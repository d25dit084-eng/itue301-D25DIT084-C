import React, { useState } from 'react';
import AppointmentCard from '../components/AppointmentCard';

function BookingPage() {
  // Task 2: Form state management using useState
  const [patientName, setPatientName] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');

  // Task 1: Static appointment data preserved
  const staticAppointment = {
    patientName: "Rahul Patel",
    doctorName: "Dr. Mehta",
    date: "20-08-2026",
    timeSlot: "10:00 AM",
    status: "confirmed"
  };

  return (
    <div className="page">
      <h2>Appointment Booking Form</h2>

      <form className="booking-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <label htmlFor="patientNameInput">Patient Name:</label>
          <input
            id="patientNameInput"
            type="text"
            placeholder="Enter patient name"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="doctorNameInput">Doctor Name:</label>
          <input
            id="doctorNameInput"
            type="text"
            placeholder="Enter doctor name"
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="dateInput">Date:</label>
          <input
            id="dateInput"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="timeSlotInput">Time Slot:</label>
          <input
            id="timeSlotInput"
            type="text"
            placeholder="e.g. 10:00 AM"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
          />
        </div>
      </form>

      {/* Meaningful live state display as inputs change */}
      <div className="live-preview">
        <h3>Live Form State</h3>
        <p><strong>Patient Name:</strong> {patientName || "(Not entered)"}</p>
        <p><strong>Doctor Name:</strong> {doctorName || "(Not entered)"}</p>
        <p><strong>Date:</strong> {date || "(Not selected)"}</p>
        <p><strong>Time Slot:</strong> {timeSlot || "(Not entered)"}</p>
      </div>

      {/* Task 1 AppointmentCard preserved */}
      <div className="existing-booking">
        <h2>Existing Booking Summary (Task 1)</h2>
        <AppointmentCard
          patientName={staticAppointment.patientName}
          doctorName={staticAppointment.doctorName}
          date={staticAppointment.date}
          timeSlot={staticAppointment.timeSlot}
          status={staticAppointment.status}
        />
      </div>
    </div>
  );
}

export default BookingPage;
