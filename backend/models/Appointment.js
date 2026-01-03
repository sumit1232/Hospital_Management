// models/Appointment.js

const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientName: {
    type: String,
    required: true,
    trim: true
  },
  doctorName: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    required: true
  }
}, {
  timestamps: true  // Adds createdAt and updatedAt automatically
});

const Appointment = mongoose.model('Appointment', appointmentSchema);

module.exports = Appointment;
