import React, { useState, useEffect } from 'react';
import './DoctorsPage.css';

function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('http://localhost:5000/api/v1/doctors');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const doctorsData = await response.json();
        setData(doctorsData);
      } catch (err) {
        setError('Failed to load doctors. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  return (
    <div className="doctors-page">
      <h1>Doctors Page</h1>

      {loading && <p className="loading-message">Loading doctors...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <div className="doctors-list">
          {data.map((doctor) => (
            <div key={doctor.id} className="doctor-card">
              <h3>{doctor.name}</h3>
              <p><strong>Specialisation:</strong> {doctor.specialisation}</p>
              <p>
                <strong>Availability:</strong>{' '}
                <span
                  className={`availability ${
                    doctor.available ? 'availability-available' : 'availability-unavailable'
                  }`}
                >
                  {doctor.available ? 'Available' : 'Not Available'}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DoctorsPage;
