import React, { useState } from 'react';
import './BookingPage.css';

function BookingPage() {
  const [formData, setFormData] = useState({
    patientName: '',
    doctorName: '',
    date: '',
    timeSlot: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
    setSubmitted(true);
  };

  return (
    <div className="booking-page">
      <h1>Booking Page</h1>

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="patientName">Patient Name:</label>
          <input
            type="text"
            id="patientName"
            name="patientName"
            value={formData.patientName}
            onChange={handleChange}
            placeholder="Enter patient name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="doctorName">Doctor Name:</label>
          <select
            id="doctorName"
            name="doctorName"
            value={formData.doctorName}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Doctor --</option>
            <option value="Dr. Sarah Smith">Dr. Sarah Smith</option>
            <option value="Dr. Robert Chen">Dr. Robert Chen</option>
            <option value="Dr. Emily Taylor">Dr. Emily Taylor</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date">Date:</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="timeSlot">Time Slot:</label>
          <select
            id="timeSlot"
            name="timeSlot"
            value={formData.timeSlot}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Time Slot --</option>
            <option value="09:00 AM - 09:30 AM">09:00 AM - 09:30 AM</option>
            <option value="10:00 AM - 10:30 AM">10:00 AM - 10:30 AM</option>
            <option value="02:00 PM - 02:30 PM">02:00 PM - 02:30 PM</option>
          </select>
        </div>

        <button type="submit" className="submit-btn">
          Book Appointment
        </button>
      </form>

      {/* Live State Update Preview */}
      <div className="live-preview">
        <p><strong>You are booking as:</strong> {formData.patientName || '(Pending input)'}</p>
        {formData.doctorName && <p><strong>Selected Doctor:</strong> {formData.doctorName}</p>}
      </div>

      {/* Submission Confirmation Message */}
      {submitted && (
        <div className="confirmation-message">
          Appointment request submitted
        </div>
      )}
    </div>
  );
}

export default BookingPage;
