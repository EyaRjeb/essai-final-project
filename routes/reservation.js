const express = require('express');
const Reservation = require('../models/Reservation');

const router = express.Router();

// Add reservation
router.post('/add', async (req, res) => {
  try {
    const newReservation = new Reservation(req.body);
    const saved = await newReservation.save();
    res.status(201).json({ reservation: saved });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all reservations
router.get('/', async (req, res) => {
  try {
    const reservations = await Reservation.find();
    res.status(200).json({ reservations });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get reservations for a specific user
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const reservations = await Reservation.find({ email: userId }); // Using email as identifier
    res.status(200).json({ reservations });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete reservation
router.delete('/:id', async (req, res) => {
  try {
    await Reservation.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Reservation deleted', id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Edit reservation
router.put('/:id', async (req, res) => {
  try {
    const updated = await Reservation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ reservation: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
