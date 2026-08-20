import React, { useEffect, useState } from 'react';

function DoctorsPage() {
  // Three conceptual states required for Task 4
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch('http://localhost:5000/api/v1/doctors');

        if (!response.ok) {
          throw new Error(`Failed to fetch doctors: ${response.statusText}`);
        }

        const result = await response.json();

        // Task 3 API returns { success: true, data: [...] }
        setData(result.data || []);
      } catch (err) {
        setError(err.message || 'Error loading doctor directory.');
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <h2>Doctors Directory</h2>
        <p className="loading-state">Loading doctors...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <h2>Doctors Directory</h2>
        <p className="error-state">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Doctors Directory</h2>
      <div className="doctor-list">
        {data.map((doctor) => (
          <div className="doctor-card" key={doctor.id}>
            <h3>{doctor.name}</h3>
            <p><strong>Specialisation:</strong> {doctor.specialisation}</p>
            <p>
              <strong>Availability:</strong>{' '}
              <span className={doctor.available ? 'avail-yes' : 'avail-no'}>
                {doctor.available ? 'Available' : 'Not Available'}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DoctorsPage;
