import React, { useEffect, useState } from 'react';
import './admin.css';

const AdminBooking = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/bookings') 
      .then(res => res.json())
      .then(data => setBookings(data))
      .catch(err => console.error('❌ Booking fetch error:', err));
  }, []);

  return (
    <>
  <div className="booking-table">

      <h3>All Bookings</h3>
      <table>
        <thead>
          <tr>
            <th>S.No.</th>
            <th>Name</th>
            <th>Phone</th>
            <th>Service</th>
            <th>Date</th>
            <th>Status</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {bookings.length === 0 ? (
            <tr><td colSpan="7">No bookings found</td></tr>
          ) : (
            bookings.map((b, idx) => (
              <tr key={b.booking_id}>
                <td>{idx + 1}</td>
                <td>{b.name}</td>
                <td>{b.phone}</td>
                <td>{b.service}</td>
                <td>{b.date?.split('T')[0]}</td>
                <td>{b.status}</td>
                <td>{new Date(b.created_at).toLocaleString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
    </>
  );
};

export default AdminBooking;
