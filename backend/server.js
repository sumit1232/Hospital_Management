// server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const patientsRouter = require('./routes/patients');
const doctorsRouter = require('./routes/doctors');
const appointmentsRouter = require('./routes/appointments');  // Fixed spelling: appoinments -> appointments

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());  // Replaced bodyParser.json() - built-in since Express 4.16+

// MongoDB Connection with modern options and error handling
mongoose.connect('mongodb://localhost:27017/hospital')
  .then(() => console.log('✅ MongoDB database connection established successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/patients', patientsRouter);
app.use('/doctors', doctorsRouter);
app.use('/appointments', appointmentsRouter);

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
