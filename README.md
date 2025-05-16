# BookMyEvent - Event Booking Platform

BookMyEvent is a comprehensive event booking platform that allows users to browse, book, and manage event tickets with a seamless payment experience.

## Features

- Browse and search for various events
- Detailed event pages with information
- Secure payment processing (using fake payment gateway for demo)
- User authentication and profile management
- Event recommendations based on user preferences
- Admin dashboard for event management

## Technology Stack

- Frontend: React.js with hooks
- Backend: Express.js
- Database: Firebase Firestore
- Authentication: Firebase Auth
- Payment: Fake Razorpay integration (for demonstration)
- UI: Custom CSS with responsive design

## Installation and Setup

1. Clone the repository:
```
git clone <repository-url>
cd BME-BookMyEvent
```

2. Install dependencies:
```
npm install
```

3. Create a `.env` file in the root directory with the following variables:
```
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_firebase_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_firebase_app_id
```

## Running the Application

### Development Mode

To run both the client and server concurrently:

```bash
npm run dev
```

This will start:
- React frontend on http://localhost:3000
- Express backend on http://localhost:5000

### Running Client Only

```bash
npm run client
```

### Running Server Only

```bash
npm run server
```

## Payment Testing

The application uses a fake Razorpay integration for demonstration purposes. No real payments are processed.

When testing the payment flow:
1. Click on "Book Now" for any event
2. Use any test card information in the payment form
3. The transaction will always succeed and you'll see a confirmation

## Features Implemented

1. User Authentication
   - Sign up / Login
   - User Profile Management

2. Event Management
   - Browse Events
   - Event Details View
   - Book Events
   - View Registered Events

3. Admin Dashboard
   - Create and Manage Events
   - User Management
   - Analytics Dashboard

## License

This project is licensed under the MIT License - see the LICENSE file for details.
