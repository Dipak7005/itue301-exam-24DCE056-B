require('dotenv').config();
const mongoose = require('mongoose');

const Patient = require('./models/Patient');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');

const seedDatabase = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hospital_system';

  try {
    console.log('Connecting to MongoDB for seeding...');
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB successfully.');

    // Clear previous test records if existing
    await Patient.deleteMany({ email: 'test.patient@example.com' });
    await Doctor.deleteMany({ email: 'test.doctor@example.com' });

    // a) Create one valid Patient, one valid Doctor, and one valid Appointment referencing them
    console.log('\n--- Creating Valid Documents ---');
    const validPatient = await Patient.create({
      name: 'Alice Johnson',
      email: 'test.patient@example.com',
      phone: '123-456-7890',
      bloodGroup: 'O+',
      age: 29,
    });
    console.log('Valid Patient Created:', validPatient._id, validPatient.name);

    const validDoctor = await Doctor.create({
      name: 'Dr. Alan Grant',
      email: 'test.doctor@example.com',
      specialisation: 'General Medicine',
      available: true,
    });
    console.log('Valid Doctor Created:', validDoctor._id, validDoctor.name);

    const validAppointment = await Appointment.create({
      patientId: validPatient._id,
      doctorId: validDoctor._id,
      date: '2026-09-01',
      timeSlot: '09:00 AM - 09:30 AM',
      status: 'confirmed',
      reason: 'Annual Health Checkup',
    });
    console.log('Valid Appointment Created:', validAppointment._id);

    // b) Attempt to create a Patient with invalid bloodGroup ("Z+") to demonstrate validation failure
    console.log('\n--- Testing Validation Failure (Invalid bloodGroup "Z+") ---');
    try {
      await Patient.create({
        name: 'Invalid Patient',
        email: 'invalid.patient@example.com',
        bloodGroup: 'Z+',
      });
    } catch (validationErr) {
      console.log('Caught Expected Validation Error:');
      console.log('Error Message:', validationErr.message);
    }

  } catch (err) {
    console.error('Seed script execution error:', err.message);
  } finally {
    await mongoose.connection.close();
    console.log('\nMongoDB connection closed.');
  }
};

seedDatabase();
