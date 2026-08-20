import React from 'react';
import './AppointmentCard.css';

function AppointmentCard({ patientName, doctorName, date, timeSlot, status }) {
  const statusClass = `appointment-status status-${status ? status.toLowerCase() : ''}`;

  return (
    <div className="appointment-card">
      <h3>Appointment Details</h3>
      <p><strong>Patient Name:</strong> {patientName}</p>
      <p><strong>Doctor Name:</strong> {doctorName}</p>
      <p><strong>Date:</strong> {date}</p>
      <p><strong>Time Slot:</strong> {timeSlot}</p>
      <p>
        <strong>Status:</strong>{' '}
        <span className={statusClass}>{status}</span>
      </p>
    </div>
  );
}

export default AppointmentCard;
