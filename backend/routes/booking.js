const express = require('express');
const router = express.Router();
const db = require('../db'); 
const { v4: uuidv4 } = require('uuid');

// POST /bookings
router.post('/bookings', (req, res) => {
  const {
    name,
    phone,
    email,
    service,
    date,
    address,
    message
  } = req.body;

  const booking_id = uuidv4(); // generate unique booking_id
  const status = 'Pending';

  const sql = `
    INSERT INTO bookings 
    (booking_id, name, phone, email, service, date, address, message, status) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const values = [booking_id, name, phone, email, service, date, address, message, status];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Error inserting booking:', err);
      return res.status(500).json({ error: 'Booking failed' });
    }
    res.status(201).json({ message: 'Booking successful', booking_id });
  });
});



//  API Route to Fetch Bookings
router.get('/bookings', (req, res) => {
  const sql = 'SELECT * FROM bookings ORDER BY created_at DESC';

  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching bookings:', err);
      return res.status(500).json({ error: 'Failed to fetch bookings' });
    }
    res.json(results);
  });
});

module.exports = router;
