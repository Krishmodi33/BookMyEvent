import React, { useEffect, useState } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import ReminderPopup from '../pages/dashboard/ReminderPopup';

const ReminderCheck = () => {
  const { currentUser } = useContext(AuthContext);
  const [reminderEvent, setReminderEvent] = useState(null);

  useEffect(() => {
    const checkReminders = async () => {
      if (!currentUser) return;

      try {
        const userDocRef = doc(db, "users", currentUser.uid);
        const userDocSnap = await getDoc(userDocRef);
        
        if (!userDocSnap.exists()) return;

        const userData = userDocSnap.data();
        const reminders = userData.reminders || {};
        const purchasedEvents = userData.purchasedEvents || [];

        // Get tomorrow's date
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);

        // Check for events with reminders that are tomorrow
        const tomorrowEvents = purchasedEvents.filter(event => {
          const eventDate = new Date(event.eventDate);
          eventDate.setHours(0, 0, 0, 0);
          return reminders[event.paymentID] && eventDate.getTime() === tomorrow.getTime();
        });

        // If there's an event tomorrow with a reminder, show the popup
        if (tomorrowEvents.length > 0) {
          setReminderEvent(tomorrowEvents[0]);
        }
      } catch (error) {
        console.error("Error checking reminders:", error);
      }
    };

    checkReminders();
  }, [currentUser]);

  if (!reminderEvent) return null;

  return (
    <ReminderPopup
      event={reminderEvent}
      onClose={() => setReminderEvent(null)}
    />
  );
};

export default ReminderCheck; 