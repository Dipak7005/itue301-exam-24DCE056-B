const doctors = [
  { id: 'doc-1', name: 'Dr. Sarah Smith', specialisation: 'Cardiology', available: true },
  { id: 'doc-2', name: 'Dr. Robert Chen', specialisation: 'Neurology', available: true },
  { id: 'doc-3', name: 'Dr. Emily Taylor', specialisation: 'Pediatrics', available: false },
  { id: 'doc-4', name: 'Dr. James Wilson', specialisation: 'Orthopedics', available: true },
];

const appointments = [
  {
    id: 'apt-1',
    patientId: 'pat-101',
    doctorId: 'doc-1',
    date: '2026-08-25',
    timeSlot: '10:00 AM - 10:30 AM',
    status: 'confirmed',
    reason: 'Routine Cardiology Checkup',
  },
  {
    id: 'apt-2',
    patientId: 'pat-102',
    doctorId: 'doc-2',
    date: '2026-08-26',
    timeSlot: '02:00 PM - 02:30 PM',
    status: 'pending',
    reason: 'Headache Consultation',
  },
];

module.exports = { doctors, appointments };
