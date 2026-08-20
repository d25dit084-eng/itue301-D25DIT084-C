import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import Patient from './models/Patient.js';
import Doctor from './models/Doctor.js';
import Appointment from './models/Appointment.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for cross-origin requests from React frontend
app.use(cors());

// Express JSON body parser
app.use(express.json());

// Task 3 Step 9 & 10: Global Request Logger Middleware
const requestLogger = (req, res, next) => {
  console.log(`[${req.method}] ${req.path} [${new Date().toISOString()}]`);
  next();
};

app.use(requestLogger);

// Task 3 Step 4 & 5: In-memory Data Arrays (preserved for Task 3/4 compatibility)
const appointmentsInMemory = [
  {
    id: 1,
    patientId: 1,
    doctorId: 1,
    date: "2026-08-20",
    timeSlot: "10:00 AM",
    status: "confirmed",
    reason: "Regular checkup"
  }
];

const doctorsInMemory = [
  {
    id: 1,
    name: "Dr. Mehta",
    email: "mehta@example.com",
    specialisation: "Cardiologist",
    available: true
  },
  {
    id: 2,
    name: "Dr. Shah",
    email: "shah@example.com",
    specialisation: "Dermatologist",
    available: true
  }
];

// ============================================================
// Task 3: In-memory REST API Endpoints (preserved)
// ============================================================

// GET /api/v1/appointments -> Return all appointments (200 OK)
app.get('/api/v1/appointments', (req, res) => {
  res.status(200).json({
    success: true,
    data: appointmentsInMemory
  });
});

// POST /api/v1/appointments -> Create a new appointment (201 Created)
app.post('/api/v1/appointments', (req, res) => {
  const { patientId, doctorId, date, timeSlot, status, reason } = req.body;
  const newAppointment = {
    id: appointmentsInMemory.length + 1,
    patientId: patientId || 1,
    doctorId: doctorId || 1,
    date: date || new Date().toISOString().split('T')[0],
    timeSlot: timeSlot || "10:00 AM",
    status: status || "pending",
    reason: reason || "General Consultation"
  };

  appointmentsInMemory.push(newAppointment);

  res.status(201).json({
    success: true,
    data: newAppointment
  });
});

// GET /api/v1/doctors -> Return all doctors (200 OK)
app.get('/api/v1/doctors', (req, res) => {
  res.status(200).json({
    success: true,
    data: doctorsInMemory
  });
});

// ============================================================
// Task 5: MongoDB/Mongoose REST API Endpoints
// ============================================================

// POST /api/v1/db/patients -> Create a patient in MongoDB
app.post('/api/v1/db/patients', async (req, res, next) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json({ success: true, data: patient });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/db/patients -> Get all patients from MongoDB
app.get('/api/v1/db/patients', async (req, res, next) => {
  try {
    const patients = await Patient.find();
    res.status(200).json({ success: true, data: patients });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/db/doctors -> Create a doctor in MongoDB
app.post('/api/v1/db/doctors', async (req, res, next) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.status(201).json({ success: true, data: doctor });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/db/doctors -> Get all doctors from MongoDB
app.get('/api/v1/db/doctors', async (req, res, next) => {
  try {
    const doctors = await Doctor.find();
    res.status(200).json({ success: true, data: doctors });
  } catch (err) {
    next(err);
  }
});

// POST /api/v1/db/appointments -> Create an appointment in MongoDB
app.post('/api/v1/db/appointments', async (req, res, next) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json({ success: true, data: appointment });
  } catch (err) {
    next(err);
  }
});

// GET /api/v1/db/appointments -> Get all appointments from MongoDB (with populate)
app.get('/api/v1/db/appointments', async (req, res, next) => {
  try {
    const appointments = await Appointment.find()
      .populate('patientId')
      .populate('doctorId');
    res.status(200).json({ success: true, data: appointments });
  } catch (err) {
    next(err);
  }
});

// Controlled error testing route (Task 3 Step 13)
app.get('/api/v1/error-test', (req, res, next) => {
  const testError = new Error("Controlled Error for Middleware Testing");
  next(testError);
});

// ============================================================
// Global Error-Handling Middleware (Must be LAST middleware)
// Handles both Mongoose validation errors and general errors
// ============================================================
app.use((err, req, res, next) => {
  console.error("Global Error Handler caught:", err.message);

  // Handle Mongoose Validation Errors
  if (err.name === 'ValidationError') {
    const errors = {};
    for (const field in err.errors) {
      errors[field] = err.errors[field].message;
    }
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  // Handle Mongoose Duplicate Key Errors
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'Duplicate field value',
      errors: err.keyValue
    });
  }

  // Default: Internal Server Error
  res.status(500).json({
    success: false,
    message: "Internal Server Error"
  });
});

// ============================================================
// MongoDB Connection & Server Startup
// ============================================================
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

startServer();
