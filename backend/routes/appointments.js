const express = require('express');
const router = express.Router();
const { appointments } = require('../data/store');

// GET /api/v1/appointments - return all appointments
router.get('/', (req, res) => {
  res.status(200).json(appointments);
});

// POST /api/v1/appointments - create a new appointment
router.post('/', (req, res) => {
  const { patientId, doctorId, date, timeSlot, status, reason } = req.body;

  if (!patientId || !doctorId || !date || !timeSlot) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: patientId, doctorId, date, timeSlot',
    });
  }

  const newAppointment = {
    id: `apt-${Date.now()}`,
    patientId,
    doctorId,
    date,
    timeSlot,
    status: status || 'pending',
    reason: reason || '',
  };

  appointments.push(newAppointment);
  res.status(201).json(newAppointment);
});

module.exports = router;
