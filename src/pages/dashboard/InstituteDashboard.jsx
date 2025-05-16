import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { db } from '../../firebase';
import { collection, getDocs, doc, updateDoc, getDoc } from 'firebase/firestore';
import "./InstituteDashboard.css";

function InstituteDashboard() {
    const { instituteId } = useParams();
    const navigate = useNavigate();

    const [stats, setStats] = useState({ events: 0, students: 0, revenue: 0 });
    const [events, setEvents] = useState([]);
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editEvent, setEditEvent] = useState(null); // Event being edited
    const [instituteProfilePic, setInstituteProfilePic] = useState("");

    // Category options
    const categories = [
        "sports",
        "academics",
        "hackathons",
        "cultural",
        "others"
    ];

    useEffect(() => {
        let isMounted = true;

        const fetchDashboardData = async () => {
            try {
                if (!instituteId || instituteId === ":instituteId") {
                    console.error("Invalid Institute ID:", instituteId);
                    return;
                }

                // Fetch institute profile picture
                const instituteDoc = await getDoc(doc(db, 'institutes', instituteId));
                if (instituteDoc.exists() && instituteDoc.data().collegePicture) {
                    setInstituteProfilePic(instituteDoc.data().collegePicture);
                }

                console.log("Fetching events for Institute Name:", instituteId);

                const eventsSnapshot = await getDocs(collection(db, 'events'));
                let eventList = [];
                let studentList = [];
                let totalRevenue = 0;

                eventsSnapshot.forEach(doc => {
                    const eventData = doc.data();
                    console.log("Event Data:", eventData);

                    if (eventData.participantName === instituteId) {
                        eventList.push({ id: doc.id, ...eventData });

                        let registrations = eventData.registeredUsers ? eventData.registeredUsers.length : 0;
                        let ticketPrice = parseInt(eventData.ticketPrice) || 0;

                        totalRevenue += ticketPrice * registrations;

                        if (eventData.registeredUsers) {
                            eventData.registeredUsers.forEach(user => {
                                studentList.push({
                                    name: user.name || user.studentName || "Unknown",
                                    email: user.email || "Unknown",
                                    eventName: eventData.eventName,
                                    amountPaid: ticketPrice > 0 ? `₹${ticketPrice}` : null,
                                });
                            });
                        }
                    }
                });

                if (isMounted) {
                    console.log("Final Events List:", eventList);
                    console.log("Final Students List:", studentList);
                    console.log("Total Revenue:", totalRevenue);

                    setStats({ events: eventList.length, students: studentList.length, revenue: totalRevenue });
                    setEvents(eventList);
                    setStudents(studentList);
                    setLoading(false);
                }
            } catch (error) {
                console.error("Error fetching dashboard data:", error);
            }
        };

        fetchDashboardData();

        return () => { isMounted = false; };
    }, [instituteId]);

    const handleEditEvent = (event) => {
        setEditEvent({ ...event });
    };

    const handleSaveEvent = async () => {
        if (!editEvent) return;

        try {
            const eventRef = doc(db, 'events', editEvent.id);
            await updateDoc(eventRef, {
                eventName: editEvent.eventName,
                eventDate: editEvent.eventDate,
                eventTime: editEvent.eventTime,
                ticketPrice: editEvent.ticketPrice,
                category: editEvent.category
            });

            setEvents(events.map(event => event.id === editEvent.id ? editEvent : event));
            setEditEvent(null);
        } catch (error) {
            console.error("Error updating event:", error);
        }
    };

    if (!instituteId || instituteId === ":instituteId") {
        return <p style={{ color: 'red', textAlign: 'center' }}>Error: Invalid Institute ID.</p>;
    }

    if (loading) {
        return <p style={{ textAlign: 'center' }}>Loading...</p>;
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <div className="header-content">
                    {instituteProfilePic && (
                        <img 
                            src={instituteProfilePic} 
                            alt="Institute Profile" 
                            className="institute-profile-pic"
                        />
                    )}
                    <h1 className="dashboard-title">Institute Dashboard</h1>
                    <button className="create-event-btn" onClick={() => navigate('/details/eventuploader')}>
                        Create Event
                    </button>
                </div>
            </div>

            <div className="dashboard-stats">
                <h3>Events Created: {stats.events}</h3>
                <h3>Students Registered: {stats.students}</h3>
                <h3>Revenue Generated: ₹{stats.revenue}</h3>
            </div>

            <h2>Events Created</h2>
            <div className="dashboard-events">
                {events.length === 0 ? (
                    <p>No events created yet.</p>
                ) : (
                    events.map((event, index) => (
                        <div key={index} className="event-item">
                            <h3>{event.eventName}</h3>
                            <p><strong>Date:</strong> {event.eventDate}</p>
                            <p><strong>Time:</strong> {event.eventTime || "Not Set"}</p>
                            <p><strong>Ticket Price:</strong> ₹{event.ticketPrice || "Free"}</p>
                            <p><strong>Registrations:</strong> {students.filter(s => s.eventName === event.eventName).length}</p>
                            <div className="event-actions">
                                <button className="edit-event-btn" onClick={() => handleEditEvent(event)}>
                                    Edit Event
                                </button>
                                <button 
                                    className="chat-event-btn" 
                                    onClick={() => navigate(`/chat/${event.id}`)}
                                >
                                    Event Chat
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <h2>Registered Students</h2>
            <div className="dashboard-students">
                {students.length === 0 ? (
                    <p>No students registered yet.</p>
                ) : (
                    students.map((student, index) => (
                        <div key={index} className="student-item">
                            <p><strong>Name:</strong> {student.name}</p>
                            <p><strong>Event:</strong> {student.eventName}</p>
                            {student.amountPaid && <p><strong>Payment:</strong> {student.amountPaid}</p>}
                        </div>
                    ))
                )}
            </div>

            {editEvent && (
                <div className="edit-event-modal">
                    <h3>Edit Event</h3>
                    <input
                        type="text"
                        value={editEvent.eventName}
                        onChange={(e) => setEditEvent({...editEvent, eventName: e.target.value})}
                        placeholder="Event Name"
                    />
                    <input
                        type="date"
                        value={editEvent.eventDate}
                        onChange={(e) => setEditEvent({...editEvent, eventDate: e.target.value})}
                    />
                    <input
                        type="time"
                        value={editEvent.eventTime}
                        onChange={(e) => setEditEvent({...editEvent, eventTime: e.target.value})}
                    />
                    <input
                        type="number"
                        value={editEvent.ticketPrice}
                        onChange={(e) => setEditEvent({...editEvent, ticketPrice: e.target.value})}
                        placeholder="Ticket Price"
                    />
                    <select
                        value={editEvent.category || ""}
                        onChange={(e) => setEditEvent({...editEvent, category: e.target.value})}
                    >
                        <option value="">Select Category</option>
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </option>
                        ))}
                    </select>
                    <div className="edit-event-buttons">
                        <button onClick={handleSaveEvent}>Save</button>
                        <button onClick={() => setEditEvent(null)}>Cancel</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default InstituteDashboard;
