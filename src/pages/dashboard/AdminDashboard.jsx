import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { db } from '../../firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';
import "./AdminDashboard.css";
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
    const [content, setContent] = useState([]);
    const [loading, setLoading] = useState(false);
    const [events, setEvents] = useState([]);
    const [stats, setStats] = useState({ institutions: 0, students: 0, events: 0 });
    const [urls, setUrls] = useState([]);
    const [instituteNames, setInstituteNames] = useState([]);
    const [savingEvents, setSavingEvents] = useState(false);
    const [saveStatus, setSaveStatus] = useState({ success: false, message: '', count: 0 });
    const [crawlStatus, setCrawlStatus] = useState({ success: false, message: '' });
    const navigate = useNavigate();

    useEffect(() => {
        const fetchStatsAndUrls = async () => {
            try {
                const institutesSnapshot = await getDocs(collection(db, 'institutes'));
                const studentsSnapshot = await getDocs(collection(db, 'users'));
                const eventsSnapshot = await getDocs(collection(db, 'events'));

                setStats({
                    institutions: institutesSnapshot.size,
                    students: studentsSnapshot.size,
                    events: eventsSnapshot.size
                });

                // Fetch URLs where allowWebCrawling is true
                const q = query(collection(db, 'institutes'), where('allowWebCrawling', '==', true));
                const eligibleInstitutesSnapshot = await getDocs(q);
                const eventLinks = eligibleInstitutesSnapshot.docs
                    .map(doc => doc.data().eventPageLink)
                    .filter(link => link); // Ensure no null/undefined values

                setUrls(eventLinks);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchStatsAndUrls();
    }, []);

    const handleCrawl = async () => {
        if (urls.length === 0) {
            alert('No valid event page links available for crawling.');
            return;
        }

        setLoading(true);
        setCrawlStatus({ success: false, message: 'Crawling in progress...' });
        setEvents([]);
        setContent([]);
        setInstituteNames([]);
        
        try {
            const response = await axios.post('http://localhost:5000/crawl', { urls });
            setContent(response.data.contents);
            setInstituteNames(response.data.instituteNames || []);

            let allEvents = [];
            response.data.contents.forEach((siteContent, index) => {
                // Extract events from the content
                const eventCards = siteContent.match(/<article[^>]*class="event-card"[^>]*>[\s\S]*?<\/article>/gi) || [];
                
                eventCards.forEach(card => {
                    const nameMatch = card.match(/<h2[^>]*class="event-title"[^>]*>(.*?)<\/h2>/i);
                    const dateMatch = card.match(/Date:\s*([^<]+)/i);
                    const timeMatch = card.match(/Time:\s*([^<]+)/i);
                    const locationMatch = card.match(/Location:\s*([^<]+)/i);
                    const descriptionMatch = card.match(/Description:\s*([^<]+)/i) || card.match(/<p[^>]*class="event-description"[^>]*>(.*?)<\/p>/i);
                    const priceMatch = card.match(/Price:\s*([^<]+)/i) || card.match(/<div[^>]*class="event-price"[^>]*>(.*?)<\/div>/i);

                    if (nameMatch) {
                        const event = {
                            name: nameMatch[1].replace(/<[^>]+>/g, '').trim(),
                            date: dateMatch ? dateMatch[1].trim() : '',
                            time: timeMatch ? timeMatch[1].trim() : '',
                            location: locationMatch ? locationMatch[1].trim() : '',
                            description: descriptionMatch ? descriptionMatch[1].replace(/<[^>]+>/g, '').trim() : '',
                            price: priceMatch ? priceMatch[1].replace(/Price:\s*/i, '').trim() : '',
                            instituteName: response.data.instituteNames[index] || 'Unknown Institute'
                        };

                        // Only add events that have at least a name
                        if (event.name) {
                            allEvents.push(event);
                        }
                    }
                });

                // If no events found with article tags, try div-based structure
                if (eventCards.length === 0) {
                    const eventDivs = siteContent.match(/<div[^>]*class="event-details"[^>]*>[\s\S]*?<\/div>/gi) || [];
                    
                    eventDivs.forEach(div => {
                        const nameMatch = div.match(/<h2[^>]*>(.*?)<\/h2>/i) || div.match(/<div[^>]*class="event-title"[^>]*>(.*?)<\/div>/i);
                        const dateMatch = div.match(/Date:\s*([^<]+)/i);
                        const timeMatch = div.match(/Time:\s*([^<]+)/i);
                        const locationMatch = div.match(/Location:\s*([^<]+)/i);
                        const descriptionMatch = div.match(/Description:\s*([^<]+)/i);
                        const priceMatch = div.match(/Price:\s*([^<]+)/i);

                        if (nameMatch) {
                            const event = {
                                name: nameMatch[1].replace(/<[^>]+>/g, '').trim(),
                                date: dateMatch ? dateMatch[1].trim() : '',
                                time: timeMatch ? timeMatch[1].trim() : '',
                                location: locationMatch ? locationMatch[1].trim() : '',
                                description: descriptionMatch ? descriptionMatch[1].replace(/<[^>]+>/g, '').trim() : '',
                                price: priceMatch ? priceMatch[1].replace(/Price:\s*/i, '').trim() : '',
                                instituteName: response.data.instituteNames[index] || 'Unknown Institute'
                            };

                            // Only add events that have at least a name
                            if (event.name) {
                                allEvents.push(event);
                            }
                        }
                    });
                }
            });

            setEvents(allEvents);
            setCrawlStatus({ 
                success: true, 
                message: `Successfully crawled ${response.data.contents.length} pages and found ${allEvents.length} events.` 
            });
        } catch (error) {
            console.error('Error fetching content:', error);
            setCrawlStatus({ 
                success: false, 
                message: `Failed to fetch content: ${error.message}` 
            });
        } finally {
            setLoading(false);
        }
    };

    // Helper function to extract date and time from a string
    const extractDateTime = (dateTimeStr) => {
        // Common date formats
        const dateFormats = [
            /(\d{1,2}(?:st|nd|rd|th)?\s+(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{4})/i,
            /(\d{4}-\d{2}-\d{2})/,
            /(\d{2}\/\d{2}\/\d{4})/,
            /(\d{2}-\d{2}-\d{4})/
        ];
        
        // Common time formats
        const timeFormats = [
            /(\d{1,2}:\d{2}\s*(?:AM|PM|am|pm))/,
            /(\d{1,2}\s*(?:AM|PM|am|pm))/,
            /(\d{1,2}:\d{2})/
        ];
        
        let date = dateTimeStr;
        let time = 'TBD';
        
        // Try to extract date
        for (const format of dateFormats) {
            const dateMatch = dateTimeStr.match(format);
            if (dateMatch) {
                date = dateMatch[1];
                break;
            }
        }
        
        // Try to extract time
        for (const format of timeFormats) {
            const timeMatch = dateTimeStr.match(format);
            if (timeMatch) {
                time = timeMatch[1];
                break;
            }
        }
        
        return { date, time };
    };

    // Helper function to extract events using a more generic approach
    const extractGenericEvents = (content, instituteName) => {
        const events = [];
        
        // Look for headings that might be event titles
        const headingRegex = /<h[1-6][^>]*>(.*?)<\/h[1-6]>/g;
        let headingMatch;
        
        while ((headingMatch = headingRegex.exec(content)) !== null) {
            const title = headingMatch[1].trim();
            
            // Skip if it's too short or too long to be an event title
            if (title.length < 5 || title.length > 100) continue;
            
            // Look for date, description, and location near this heading
            const contentAfterHeading = content.substring(headingMatch.index);
            
            // Extract date
            const dateRegex = /(?:Date|When|Time|Schedule):\s*([^<]+)/i;
            const dateMatch = contentAfterHeading.match(dateRegex);
            const dateTimeStr = dateMatch ? dateMatch[1].trim() : 'TBD';
            const { date, time } = extractDateTime(dateTimeStr);
            
            // Extract description
            const descRegex = /(?:Description|Details|What|About):\s*([^<]+)/i;
            const descMatch = contentAfterHeading.match(descRegex);
            const description = descMatch ? descMatch[1].trim() : 'No description available';
            
            // Extract location
            const locRegex = /(?:Location|Venue|Where):\s*([^<]+)/i;
            const locMatch = contentAfterHeading.match(locRegex);
            const location = locMatch ? locMatch[1].trim() : 'TBD';
            
            events.push({
                name: title,
                date: date,
                time: time,
                description: description,
                location: location,
                instituteName: instituteName || 'Unknown Institute'
            });
        }
        
        return events;
    };

    const handleSaveEvents = async () => {
        if (events.length === 0) {
            alert('No events to save.');
            return;
        }

        setSavingEvents(true);
        setSaveStatus({ success: false, message: 'Saving events...', count: 0 });
        
        try {
            const response = await axios.post('http://localhost:5000/save-events', { events });
            
            setSaveStatus({ 
                success: true, 
                message: `Successfully saved ${response.data.savedCount} events to the database.`, 
                count: response.data.savedCount 
            });
            
            // Update stats after saving
            const eventsSnapshot = await getDocs(collection(db, 'events'));
            setStats(prev => ({ ...prev, events: eventsSnapshot.size }));
            
        } catch (error) {
            console.error('Error saving events:', error);
            setSaveStatus({ 
                success: false, 
                message: `Failed to save events: ${error.message}`, 
                count: 0 
            });
        } finally {
            setSavingEvents(false);
        }
    };

    return (
        <div className="dashboard-container">
            <h1>Admin Dashboard</h1>
    
            {/* Display Registered Data */}
            <div className="stats-container">
                <h3>Institutions: {stats.institutions}</h3>
                <h3>Students: {stats.students}</h3>
                <h3>Events: {stats.events}</h3>
            </div>
    
            {/* Crawl Button */}
            <div className="button-group">
                <button
                    onClick={handleCrawl}
                    className="crawl-button"
                    disabled={loading || urls.length === 0}
                >
                    {loading ? 'Crawling...' : 'Crawl Events'}
                </button>

                <button
                    onClick={() => navigate('/admin/details')}
                    className="details-button"
                >
                    Detailed Info
                </button>
            </div>
    
            {/* Status Messages */}
            {crawlStatus.message && (
                <div className={`status-message ${crawlStatus.success ? 'success' : 'error'}`}>
                    {crawlStatus.message}
                </div>
            )}
    
            {/* Crawled Content Display */}
            <div className="content-section">
                {content.length > 0 && (
                    <div className="crawled-content">
                        <h2>Crawled Content</h2>
                        {content.map((html, index) => (
                            <div
                                key={index}
                                className="crawled-item"
                                dangerouslySetInnerHTML={{ __html: html }}
                            />
                        ))}
                    </div>
                )}
    
                {/* Display Crawled Events */}
                {events.length > 0 && (
                    <div className="events-section">
                        <div className="events-header">
                            <h2>Events Found ({events.length})</h2>
                            <button 
                                onClick={handleSaveEvents}
                                className="save-button"
                                disabled={savingEvents || events.length === 0}
                            >
                                {savingEvents ? 'Saving...' : 'Save All Events to Database'}
                            </button>
                        </div>
                        
                        {saveStatus.message && (
                            <div className={`status-message ${saveStatus.success ? 'success' : 'error'}`}>
                                {saveStatus.message}
                            </div>
                        )}
                        
                        <div className="events-container">
                            {events.map((event, index) => (
                                <div key={index} className="event-item">
                                    <h3>{event.name}</h3>
                                    <p><strong>Institute:</strong> {event.instituteName}</p>
                                    <p><strong>Date:</strong> {event.date}</p>
                                    <p><strong>Time:</strong> {event.time}</p>
                                    <p><strong>Description:</strong> {event.description}</p>
                                    <p><strong>Location:</strong> {event.location}</p>
                                    <p><strong>Price:</strong> {event.price}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminDashboard;
