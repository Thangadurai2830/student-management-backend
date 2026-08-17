// Centralized error handling middleware for Express

module.exports = (err, req, res, next) => {
  console.error(err.stack);

  // If error object has status, use it. Otherwise default to 500
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  res.status(status).json({
    error: message,
  });
};