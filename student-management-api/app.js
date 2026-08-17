const express = require('express');
const mongoose = require('mongoose');
const studentsRoutes = require('./routes/students');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Connect to MongoDB (no deprecated options)
mongoose.connect('mongodb://localhost:27017/studentdb')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Middleware to parse JSON bodies
app.use(express.json());

// Home route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Student Management API!',
    endpoints: [
      'GET /students',
      'POST /students',
      'GET /students/:id',
      'PUT /students/:id',
      'DELETE /students/:id'
    ]
  });
});

// Student routes
app.use('/students', studentsRoutes);

// Error handling middleware (should be last)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});