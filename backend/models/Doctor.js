// models/Doctor.js

const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  specialty: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true  // Auto-adds createdAt/updatedAt
});

const Doctor = mongoose.model('Doctor', doctorSchema);

module.exports = Doctor;
