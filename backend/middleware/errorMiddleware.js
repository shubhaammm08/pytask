// Global error handling middleware
const errorHandler = (error, req, res, next) => {
  let err = { ...error };
  err.message = error.message;

  // Log error
  console.error(error);

  // Mongoose bad ObjectId
  if (error.name === 'CastError') {
    const message = `Resource not found`;
    err = { message, statusCode: 404 };
  }

  // Mongoose duplicate key
  if (error.code === 11000) {
    const field = Object.keys(error.keyValue)[0];
    const message = `A resource with ${field} ${error.keyValue[field]} already exists`;
    err = { message, statusCode: 400 };
  }

  // JWT errors
  if (error.name === 'JsonWebTokenError') {
    const message = 'Invalid token';
    err = { message, statusCode: 401 };
  }

  if (error.name === 'TokenExpiredError') {
    const message = 'Token has expired';
    err = { message, statusCode: 401 };
  }

  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || 'Server Error',
  });
};

module.exports = errorHandler;
