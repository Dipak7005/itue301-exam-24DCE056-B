import React from 'react';
import AppointmentCard from '../components/AppointmentCard';

function HomePage() {
  const appointments = [
    {
      id: 1,
      patientName: 'John Doe',
      doctorName: 'Dr. Sarah Smith',
      date: '2026-08-25',
      timeSlot: '10:00 AM - 10:30 AM',
      status: 'confirmed',
    },
    {
      id: 2,
      patientName: 'Jane Wilson',
      doctorName: 'Dr. Robert Chen',
      date: '2026-08-26',
      timeSlot: '02:00 PM - 02:30 PM',
      status: 'pending',
    },
    {
      id: 3,
      patientName: 'Michael Brown',
      doctorName: 'Dr. Emily Taylor',
      date: '2026-08-27',
      timeSlot: '11:15 AM - 11:45 AM',
      status: 'cancelled',
    },
  ];

  return (
    <div className="home-page">
      <h1>Hospital Appointment System</h1>
      <h2>Upcoming Appointments</h2>
      <div className="appointments-list">
        {appointments.map((item) => (
          <AppointmentCard
            key={item.id}
            patientName={item.patientName}
            doctorName={item.doctorName}
            date={item.date}
            timeSlot={item.timeSlot}
            status={item.status}
          />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
