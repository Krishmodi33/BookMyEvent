import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { db, auth } from "../../firebase";
import { doc, getDoc, updateDoc, arrayUnion } from "firebase/firestore";
import FakeRazorpay from "../../components/FakeRazorpay";
import "./EventDetails.css";

function EventDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const event = location.state;
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [userData, setUserData] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showFakePayment, setShowFakePayment] = useState(false);
  const [paymentOptions, setPaymentOptions] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = auth.currentUser;
        if (user) {
          const userRef = doc(db, "users", user.uid);
          const userSnap = await getDoc(userRef);
          if (userSnap.exists()) {
            setUserData(userSnap.data());
          }
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    fetchUserData();
    
    // Check URL params for payment success
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('payment') === 'success') {
      setPaymentSuccess(true);
    }
  }, []);

  // Slideshow Effect
  useEffect(() => {
    if (!event?.images || event.images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % event.images.length);
    }, 5000); // Slower transition for better UX

    return () => clearInterval(interval);
  }, [event?.images]);

  if (!event) {
    return (
      <div className="event-not-found">
        <h2>Event not found!</h2>
        <p>The event you're looking for might have been removed or is no longer available.</p>
        <button className="back-button" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  const handlePayment = async () => {
    try {
      setIsLoading(true);
      
      // Instead of using real Razorpay API, we'll create a fake order
      const fakeOrderId = 'fake_order_' + Math.random().toString(36).substring(2, 15);
      
      const options = {
        key: "fake_key_id",
        amount: event.ticketPrice * 100,
        currency: "INR",
        name: event.eventName,
        description: "Ticket Booking",
        order_id: fakeOrderId,
        prefill: {
          name: userData?.name || "Student Name",
          email: auth.currentUser?.email || "example@email.com",
          contact: "9999999999",
        },
        theme: { color: "#3395ff" },
      };
      
      // Simulate network delay
      setTimeout(() => {
        setIsLoading(false);
        setPaymentOptions(options);
        setShowFakePayment(true);
      }, 800);
    } catch (error) {
      setIsLoading(false);
      console.error("Payment error:", error);
      alert("Payment failed to initialize. Please try again.");
    }
  };

  const handlePaymentSuccess = async (response) => {
    setIsLoading(true);
    
    const currentUser = auth.currentUser;
    if (!currentUser || !userData) {
      setIsLoading(false);
      alert("Please log in first!");
      return;
    }

    const ticketData = {
      name: userData.Student?.studentName || userData.name || "Unknown",
      email: currentUser.email,
      institution: userData.Student?.instituteName || userData.institution || "Unknown",
      paymentID: response.razorpay_payment_id,
      eventName: event.eventName,
      ticketPrice: event.ticketPrice,
      eventDate: event.eventDate,
      eventTime: event.eventTime,
      eventLocation: event.location || "N/A",
      purchaseDate: new Date().toISOString(),
    };

    try {
      // Update the event's registered users list with student's name
      await updateDoc(doc(db, "events", event.id), {
        registeredUsers: arrayUnion(ticketData),
      });

      // Save event details inside the existing users collection
      await updateDoc(doc(db, "users", currentUser.uid), {
        purchasedEvents: arrayUnion(ticketData),
      });

      setShowFakePayment(false);
      setIsLoading(false);
      setPaymentSuccess(true);

      // Show success message
      alert("Ticket purchased successfully! Redirecting to dashboard...");

      // Redirect to student dashboard with user ID
      setTimeout(() => {
        navigate(`/dashboard/StudentDashboard/${currentUser.uid}`);
      }, 1500);

    } catch (error) {
      setIsLoading(false);
      console.error("Error saving payment details:", error);
      alert("Payment successful, but data saving failed. Please contact support with your payment ID: " + response.razorpay_payment_id);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Not specified";
    
    try {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateString).toLocaleDateString(undefined, options);
    } catch (e) {
      return dateString;
    }
  };

  return (
    <div className="event-details-container">
      <h1 className="event-title">{event.eventName}</h1>

      {/* Slideshow */}
      <div className="event-image-container">
        {event.images && event.images.length > 0 ? (
          <img
            src={event.images[currentImageIndex]}
            alt={event.eventName}
            className="event-image"
          />
        ) : (
          <div className="event-image placeholder-image">
            <span>No image available</span>
          </div>
        )}
        
        {event.images && event.images.length > 1 && (
          <div className="slideshow-indicators">
            {event.images.map((_, index) => (
              <span 
                key={index} 
                className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Event metadata */}
      <div className="event-metadata">
        <div className="metadata-item">
          <span className="metadata-label">Date</span>
          <span className="metadata-value">{formatDate(event.eventDate)}</span>
        </div>
        
        <div className="metadata-item">
          <span className="metadata-label">Time</span>
          <span className="metadata-value">{event.eventTime || "TBD"}</span>
        </div>
        
        <div className="metadata-item">
          <span className="metadata-label">Price</span>
          <span className="metadata-value">₹{event.ticketPrice || "Free"}</span>
        </div>
        
        <div className="metadata-item">
          <span className="metadata-label">Location</span>
          <span className="metadata-value">{event.location || "TBD"}</span>
        </div>
      </div>

      {/* Event Category */}
      {event.category && (
        <div className="event-category">
          <h2 className="category-heading">Event Category</h2>
          <p className="category-content">
            {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
          </p>
        </div>
      )}

      {/* Complete Address */}
      {event.completeAddress && (
        <div className="event-address">
          <h2 className="address-heading">Complete Address</h2>
          <p className="address-content">{event.completeAddress}</p>
        </div>
      )}

      {/* Description */}
      <div className="event-description">
        <h2 className="description-heading">About this event</h2>
        <p>{event.description || "No description available"}</p>
      </div>

      {/* Organizer info if available */}
      <div className="organizer-info">
        <h3>Organized by</h3>
        <p>
          {event.participantName || "Anonymous"}
        </p>
      </div>

      {paymentSuccess ? (
        <div className="success-container">
          <p className="ticket-purchased">🎉 Ticket Purchased! 🎟️</p>
          <p className="confirmation-message">
            A confirmation has been sent to your email. You can view your tickets in your profile.
          </p>
          <button className="view-tickets-button" onClick={() => navigate('/registered-events')}>
            View My Tickets
          </button>
        </div>
      ) : (
        <div className="button-container">
          <button className="back-button" onClick={() => navigate(-1)}>
            Go Back
          </button>
          <button 
            className={`book-now-button ${isLoading ? 'loading' : ''}`} 
            onClick={handlePayment}
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : `Book Now for ₹${event.ticketPrice || '0'}`}
          </button>
        </div>
      )}

      {showFakePayment && paymentOptions && (
        <FakeRazorpay 
          options={paymentOptions} 
          onSuccess={handlePaymentSuccess}
          onClose={() => setShowFakePayment(false)}
        />
      )}
    </div>
  );
}

export default EventDetails;
