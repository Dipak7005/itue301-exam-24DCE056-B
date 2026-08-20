const express = require('express');
const router = express.Router();

const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

// Helper to check for Mongoose validation or duplicate key errors
const handleMongooseError = (err, res, next) => {
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: messages.join(', '),
    });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return res.status(400).json({
      success: false,
      message: `Duplicate value entered for ${field}. Must be unique.`,
    });
  }

  next(err);
};

// POST /api/v1/db/patients - create a patient
router.post('/patients', async (req, res, next) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json({
      success: true,
      data: patient,
    });
  } catch (err) {
    handleMongooseError(err, res, next);
  }
});

// POST /api/v1/db/doctors - create a doctor
router.post('/doctors', async (req, res, next) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.status(201).json({
      success: true,
      data: doctor,
    });
  } catch (err) {
    handleMongooseError(err, res, next);
  }
});

// POST /api/v1/db/appointments - create an appointment
router.post('/appointments', async (req, res, next) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json({
      success: true,
      data: appointment,
    });
  } catch (err) {
    handleMongooseError(err, res, next);
  }
});

// GET /api/v1/db/appointments - return all appointments with patient and doctor populated
router.get('/appointments', async (req, res, next) => {
  try {
    const appointments = await Appointment.find()
      .populate('patientId')
      .populate('doctorId');
    res.status(200).json({
      success: true,
      data: appointments,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
