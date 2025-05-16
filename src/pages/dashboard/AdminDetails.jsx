import React, { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { collection, getDocs, doc, deleteDoc } from 'firebase/firestore';
import './AdminDetails.css';

function AdminDetails() {
    const [students, setStudents] = useState([]);
    const [events, setEvents] = useState([]);
    const [institutes, setInstitutes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('students');

    useEffect(() => {
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        try {
            setLoading(true);
            
            // Fetch students
            const studentsSnapshot = await getDocs(collection(db, 'users'));
            const studentsData = studentsSnapshot.docs
                .filter(doc => doc.data().Student) // Only get documents with Student data
                .map(doc => ({
                    id: doc.id,
                    email: doc.data().email,
                    ...doc.data().Student
                }));
            setStudents(studentsData);

            // Fetch events with simplified fields
            const eventsSnapshot = await getDocs(collection(db, 'events'));
            const eventsData = eventsSnapshot.docs.map(doc => ({
                id: doc.id,
                name: doc.data().eventName || 'Unnamed Event',
                category: doc.data().category || 'Uncategorized',
                date: doc.data().eventDate || 'No date set',
                time: doc.data().eventTime || 'No time set',
                ...doc.data()
            }));
            setEvents(eventsData);

            // Fetch institutes with correct field mapping
            const institutesSnapshot = await getDocs(collection(db, 'institutes'));
            const institutesData = institutesSnapshot.docs.map(doc => ({
                id: doc.id,
                instituteName: doc.data().Nameinsti || 'Unnamed Institute',
                instituteLocation: doc.data().instituteName || 'Location not specified',
                instituteAddress: doc.data().instituteAddress || 'Address not specified'
            }));
            setInstitutes(institutesData);

            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }
    };

    const handleDeleteEvent = async (eventId) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await deleteDoc(doc(db, 'events', eventId));
                setEvents(events.filter(event => event.id !== eventId));
            } catch (error) {
                console.error('Error deleting event:', error);
                alert('Failed to delete event');
            }
        }
    };

    if (loading) {
        return <div className="admin-details-loading">Loading...</div>;
    }

    return (
        <div className="admin-details-container">
            <h1>Administrative Details</h1>
            
            <div className="admin-tabs">
                <button 
                    className={`tab-button ${activeTab === 'students' ? 'active' : ''}`}
                    onClick={() => setActiveTab('students')}
                >
                    Students ({students.length})
                </button>
                <button 
                    className={`tab-button ${activeTab === 'events' ? 'active' : ''}`}
                    onClick={() => setActiveTab('events')}
                >
                    Events ({events.length})
                </button>
                <button 
                    className={`tab-button ${activeTab === 'institutes' ? 'active' : ''}`}
                    onClick={() => setActiveTab('institutes')}
                >
                    Institutes ({institutes.length})
                </button>
            </div>

            <div className="admin-content">
                {activeTab === 'students' && (
                    <div className="students-list">
                        <h2>Registered Students</h2>
                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Department</th>
                                        <th>Year</th>
                                        <th>City</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.map(student => (
                                        <tr key={student.id}>
                                            <td>{student.studentName}</td>
                                            <td>{student.email}</td>
                                            <td>{student.department}</td>
                                            <td>{student.yearOfStudy}</td>
                                            <td>{student.instituteName}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'events' && (
                    <div className="events-list">
                        <h2>All Events</h2>
                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Event Name</th>
                                        <th>Category</th>
                                        <th>Date</th>
                                        <th>Time</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {events.map(event => (
                                        <tr key={event.id}>
                                            <td>{event.name}</td>
                                            <td>{event.category}</td>
                                            <td>{event.date}</td>
                                            <td>{event.time}</td>
                                            <td>
                                                <button 
                                                    className="delete-button"
                                                    onClick={() => handleDeleteEvent(event.id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'institutes' && (
                    <div className="institutes-list">
                        <h2>Registered Institutes</h2>
                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Institute Name</th>
                                        <th>Institute Location</th>
                                        <th>Address</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {institutes.map(institute => (
                                        <tr key={institute.id}>
                                            <td>{institute.instituteName}</td>
                                            <td>{institute.instituteLocation}</td>
                                            <td>{institute.instituteAddress}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminDetails; 