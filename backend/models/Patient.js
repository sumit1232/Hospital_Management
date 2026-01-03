// models/Patient.js

const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    required: true,
    min: 0,
    max: 120
  },
  gender: {
    type: String,
    required: true,
    enum: ['Male', 'Female', 'Other'],
    trim: true
  }
}, {
  timestamps: true  // Auto-adds createdAt/updatedAt
});

const Patient = mongoose.model('Patient', patientSchema);

module.exports = Patient;
