const express = require("express");
// Replace real Razorpay with a fake implementation
// const Razorpay = require("razorpay");
const crypto = require("crypto");
const cors = require("cors");
const puppeteer = require("puppeteer");
require("dotenv").config();
const { db } = require("./firebase"); // Firestore connection using Firebase Client SDK
const { collection, getDocs, query, where, addDoc, serverTimestamp } = require("firebase/firestore"); // Firestore methods
const { calculateSimilarity } = require("../../utils/tfidfService"); // TF-IDF recommendation logic

const app = express();
app.use(express.json());
app.use(cors());

// Create a fake Razorpay class for testing
class FakeRazorpay {
  constructor() {
    this.orders = {
      create: async (orderData) => {
        // Generate a fake order ID
        const orderId = "order_" + Math.random().toString(36).substring(2, 15);
        return {
          id: orderId,
          entity: "order",
          amount: orderData.amount,
          amount_paid: 0,
          amount_due: orderData.amount,
          currency: orderData.currency,
          receipt: orderData.receipt,
          status: "created",
          created_at: Date.now()
        };
      }
    };
  }
}

// Use the fake Razorpay implementation
const razorpay = new FakeRazorpay();

// ✅ Payment Route
app.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount) return res.status(400).json({ error: "Amount is required" });

    const order = await razorpay.orders.create({
      amount: amount * 100 ,// Amount should be in paise (cents)
      currency: "INR",
      receipt: `receipt_${Math.random()}`,
    });

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: "Failed to create order" });
  }
});

// ✅ Payment Verification Route
app.post("/verify-payment", (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  
  // In the fake implementation, we'll just validate that all fields exist
  // but we'll always return success
  if (razorpay_order_id && razorpay_payment_id && razorpay_signature) {
    res.json({ success: true, message: "Payment verified successfully" });
  } else {
    res.status(400).json({ success: false, message: "Invalid payment" });
  }
});

// ✅ Event Recommendation API (User Preference Based)
app.post("/recommend-events", async (req, res) => {
  try {
    const { userEmail, eventPreferences } = req.body;

    if (!userEmail || !eventPreferences) {
      return res.status(400).json({ error: "User email and preferences required" });
    }

    // Fetch all events from Firestore
    const eventsCollection = collection(db, "events");
    const eventsSnapshot = await getDocs(eventsCollection);
    const allEvents = eventsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      description: doc.data().eventName.toLowerCase(),
    }));

    // Fetch past registered events (Fix for nested `registeredUsers` array)
    const pastEvents = eventsSnapshot.docs
      .filter(doc => {
        const registeredUsers = doc.data().registeredUsers || [];
        return registeredUsers.some(user => user.email === userEmail);
      })
      .map(doc => ({
        name: doc.data().eventName,
        category: doc.data().eventCategory,
      }));

    // Extract user's past event categories
    const pastCategories = [...new Set(pastEvents.map(e => e.category))];

    // Filter only events matching past categories
    const filteredEvents = allEvents.filter(event =>
      pastCategories.includes(event.eventCategory)
    );

    // Calculate recommended events using TF-IDF similarity
    let recommendedEvents = calculateSimilarity(eventPreferences, pastEvents, filteredEvents);

    // Limit to 5 recommended events
    recommendedEvents = recommendedEvents.slice(0, 5);

    res.json(recommendedEvents);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch recommended events" });
  }
});

// ✅ Web Crawling Route
app.post("/crawl", async (req, res) => {
  try {
    const { urls } = req.body;
    if (!urls || !Array.isArray(urls)) return res.status(400).json({ error: "Invalid URLs" });

    const browser = await puppeteer.launch({ 
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    
    // Set a longer timeout for navigation
    page.setDefaultNavigationTimeout(60000);
    
    // Set viewport to ensure consistent rendering
    await page.setViewport({ width: 1280, height: 800 });
    
    let contents = [];
    let instituteNames = [];

    for (const url of urls) {
      try {
        console.log(`Crawling URL: ${url}`);
        await page.goto(url, { 
          waitUntil: "networkidle2",
          timeout: 60000 
        });
        
        // Wait for content to load
        await page.waitForSelector('body', { timeout: 30000 });
        
        // Get institute name from URL or page title
        const instituteName = await page.evaluate(() => {
          const title = document.title;
          return title.split('|')[0].trim() || title.split('-')[0].trim() || 'Unknown Institute';
        });
        
        instituteNames.push(instituteName);
        
        // Get the content with proper event structure
        const content = await page.evaluate(() => {
          const cleanText = text => text ? text.replace(/[\n\r]+/g, ' ').trim() : '';
          
          // Convert the event cards to a more parseable format
          document.querySelectorAll('.event-card, article').forEach(card => {
            // Ensure all event details are properly labeled
            const details = card.querySelectorAll('.event-details p, .event-datetime div, .event-location, .event-description');
            details.forEach(detail => {
              const text = detail.textContent.trim();
              if (text.includes(':')) return; // Already has a label
              
              if (text.match(/\d{4}-\d{2}-\d{2}/)) {
                detail.textContent = 'Date: ' + text;
              } else if (text.match(/\d{2}:\d{2}/)) {
                detail.textContent = 'Time: ' + text;
              } else if (text.match(/Mumbai|Delhi|Chennai|Bangalore|Pune/)) {
                detail.textContent = 'Location: ' + text;
              }
            });
          });
          
          return document.documentElement.innerHTML;
        });
        
        contents.push(content);
      } catch (error) {
        console.error(`Error crawling ${url}:`, error);
        contents.push(`<div>Error crawling this URL: ${error.message}</div>`);
        instituteNames.push('Unknown Institute');
      }
    }

    await browser.close();
    res.json({ contents, instituteNames });
  } catch (error) {
    console.error("Crawling failed:", error);
    res.status(500).json({ error: "Failed to crawl websites" });
  }
});

// ✅ Save Events to Database Route
app.post("/save-events", async (req, res) => {
  try {
    const { events } = req.body;
    if (!events || !Array.isArray(events)) {
      return res.status(400).json({ error: "Invalid events data" });
    }

    const savedEvents = [];
    const errors = [];

    for (const event of events) {
      try {
        // Create a unique event ID
        const eventId = event.name.toLowerCase().replace(/[^a-z0-9]/g, '-') + 
          '-' + Date.now().toString() + '-' + Math.random().toString(36).substring(2, 9);

        // Prepare event data
        const eventData = {
          eventId,
          eventName: event.name,
          eventDate: event.date,
          eventTime: event.time || "TBD",
          location: event.location,
          description: event.description,
          price: event.price || "Price not specified",
          createdBy: "admin",
          creatorName: "Admin",
          creatorEmail: "admin@system.com",
          createdAt: serverTimestamp(),
          images: [],
          instituteName: event.instituteName || "Unknown Institute",
          isCrawled: true,
          registeredUsers: []
        };

        // Save to Firestore
        await addDoc(collection(db, 'events'), eventData);
        savedEvents.push(eventData);
      } catch (error) {
        console.error("Error saving event:", error);
        errors.push({ event, error: error.message });
      }
    }

    res.json({ 
      success: true, 
      savedCount: savedEvents.length,
      savedEvents,
      errors: errors.length > 0 ? errors : null
    });
  } catch (error) {
    console.error("Error saving events:", error);
    res.status(500).json({ error: "Failed to save events to database" });
  }
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
