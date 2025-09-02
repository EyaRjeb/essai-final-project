const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  
  date: { type: String, required: true },
  time: { type: String, required: true },
  court: { type: String, required: true },
  duration: { type: String, required: true },
  players: { type: Number, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Reservation', reservationSchema);
