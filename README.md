# Hospital Appointment System

A full-stack Hospital Appointment System built for the ITUE301 Exam project. The application features a React frontend powered by Vite and a Node.js/Express backend integrated with MongoDB & Mongoose.

---

## 🚀 Tech Stack

- **Frontend**: React 19, Vite, React Router DOM, Plain CSS (No CSS frameworks/Tailwind)
- **Backend**: Node.js, Express.js, CORS, Dotenv
- **Database**: MongoDB & Mongoose ORM

---

## 📁 Repository Structure

```text
itue301-exam-24DCE056-B/
├── backend/
│   ├── data/
│   │   └── store.js             # In-memory doctors and appointments storage
│   ├── middleware/
│   │   ├── errorHandler.js      # Global structured JSON error handling middleware
│   │   └── requestLogger.js     # Custom logger format: [METHOD] [PATH] [TIMESTAMP]
│   ├── models/
│   │   ├── Appointment.js       # Mongoose Appointment schema (ref: Patient, Doctor)
│   │   ├── Doctor.js            # Mongoose Doctor schema
│   │   └── Patient.js           # Mongoose Patient schema (bloodGroup enum validation)
│   ├── routes/
│   │   ├── appointments.js      # In-memory appointments REST endpoints
│   │   ├── dbRoutes.js          # Mongoose DB-backed REST endpoints
│   │   └── doctors.js           # In-memory doctors REST endpoints
│   ├── .env.example             # Environment variable template (MONGO_URI, PORT)
│   ├── db.js                    # MongoDB Mongoose connection module
│   ├── package.json             # Backend dependencies & scripts
│   ├── seed.js                  # Database seed and schema validation test script
│   └── server.js                # Main Express server entry point
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AppointmentCard.css # Presentational component status styles
    │   │   ├── AppointmentCard.jsx # Presentational appointment card component
    │   │   ├── Navbar.css          # Navigation bar styles
    │   │   └── Navbar.jsx          # React Router Link navigation component
    │   ├── pages/
    │   │   ├── BookingPage.css     # Booking page form styles
    │   │   ├── BookingPage.jsx     # Booking form with state management & live preview
    │   │   ├── DoctorsPage.css     # Doctors directory styles
    │   │   ├── DoctorsPage.jsx     # API-driven doctors list with useEffect
    │   │   └── HomePage.jsx        # Parent-to-child prop demonstration page
    │   ├── App.css                 # Main app container layout
    │   ├── App.jsx                 # React Router routing configuration
    │   ├── index.css               # Global baseline styles
    │   └── main.jsx                # React app DOM entry point
    ├── index.html                  # Main HTML file
    ├── package.json                # Frontend dependencies & scripts
    └── vite.config.js              # Vite configuration
```

---

## ✨ Features Implemented

### 1. Component Architecture & Props (Task 1)
- Created presentational component `AppointmentCard.jsx` accepting `patientName`, `doctorName`, `date`, `timeSlot`, and `status`.
- Styled status badges (`status-confirmed`, `status-pending`, `status-cancelled`) in plain `AppointmentCard.css`.
- Rendered sample appointment cards in `HomePage.jsx` demonstrating parent-to-child prop passing.

### 2. Client Routing & State Management (Task 2)
- Integrated `react-router-dom` with routes for `/`, `/doctors`, and `/booking`.
- Navigation header component `Navbar.jsx` using `<Link>` elements.
- Interactive booking form in `BookingPage.jsx` using `useState` hooks for form input and live real-time preview (`"You are booking as: <patientName>"`).

### 3. Express REST API & Middleware (Task 3)
- Express API server listening on port `5000`.
- Custom `requestLogger` middleware outputting `[METHOD] [PATH] [TIMESTAMP]`.
- Custom global `errorHandler` middleware returning `{ success: false, message: "..." }`.
- In-memory REST endpoints (`GET /api/v1/doctors`, `GET /api/v1/appointments`, `POST /api/v1/appointments`).

### 4. REST API Integration (Task 4)
- Connected `DoctorsPage.jsx` to `http://localhost:5000/api/v1/doctors`.
- Managed `data`, `loading`, and `error` states using `useEffect` and `async/await` inside a `try/catch/finally` block.

### 5. MongoDB & Mongoose Integration (Task 5)
- MongoDB connection module in `db.js` using `process.env.MONGO_URI`.
- Mongoose schemas (`Patient`, `Doctor`, `Appointment`) with field validations (e.g., `bloodGroup` enum validation, reference relationships).
- DB-backed routes (`/api/v1/db/patients`, `/api/v1/db/doctors`, `/api/v1/db/appointments` with `.populate()`).
- Database seed script (`seed.js`) demonstrating document creation and validation error catching.

---

## 🛠️ Setup and Installation Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB instance (Local or Atlas)

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Configure Environment Variables
# Create a .env file based on .env.example:
# MONGO_URI=mongodb://localhost:27017/hospital-appointment-system
# PORT=5000

# Run Database Seed Script (Optional)
node seed.js

# Start the Express Server
npm start
```

### 2. Frontend Setup

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the Vite Development Server
npm run dev
```

---

## 📡 API Endpoints Reference

| Method | Endpoint | Description | Status Code |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/v1/doctors` | Get all in-memory doctors | 200 |
| **GET** | `/api/v1/appointments` | Get all in-memory appointments | 200 |
| **POST** | `/api/v1/appointments` | Create new in-memory appointment | 201 / 400 |
| **POST** | `/api/v1/db/patients` | Create a new patient in MongoDB | 201 / 400 |
| **POST** | `/api/v1/db/doctors` | Create a new doctor in MongoDB | 201 / 400 |
| **POST** | `/api/v1/db/appointments` | Create a new appointment in MongoDB | 201 / 400 |
| **GET** | `/api/v1/db/appointments` | Get populated appointments from MongoDB | 200 |