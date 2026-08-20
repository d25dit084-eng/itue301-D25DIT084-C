# MedCare Plus — Hospital Appointment System

A hospital appointment management system built with React (frontend) and Express + MongoDB (backend).

## Frontend Setup

```bash
npm install
npm run dev
```

The React frontend runs on `http://localhost:5173` by default (Vite dev server).

## Backend Setup

```bash
npm install
node server.js
```

Or use the npm script:

```bash
npm start
```

The Express backend runs on `http://localhost:5000` by default.

## MongoDB Setup

1. Ensure MongoDB is running locally, or configure a MongoDB Atlas cluster.
2. Create or use the `medcare_plus` database.
3. Copy `.env.example` to `.env` and set your MongoDB connection string:

```bash
cp .env.example .env
```

4. Edit `.env` with your actual connection string.

## Required Environment Variables

| Variable    | Description                           | Example                                        |
| ----------- | ------------------------------------- | ---------------------------------------------- |
| `MONGO_URI` | MongoDB connection string             | `mongodb://127.0.0.1:27017/medcare_plus`       |
| `PORT`      | Express server port (default: `5000`) | `5000`                                         |

> **Note:** Do not commit `.env` with real credentials. Use `.env.example` as a reference.

## Project Structure

```
├── src/                    # React frontend source
│   ├── components/         # Reusable components (AppointmentCard, Navigation)
│   ├── pages/              # Page components (HomePage, DoctorsPage, BookingPage)
│   ├── App.jsx             # Main application with React Router
│   ├── App.css             # Application styles
│   └── main.jsx            # Entry point
│
├── models/                 # Mongoose schemas
│   ├── Patient.js
│   ├── Doctor.js
│   └── Appointment.js
│
├── server.js               # Express backend server
├── package.json
├── .env.example            # Environment variable template
├── .gitignore
└── README.md
```
