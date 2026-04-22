/**
 * Error Handling Middleware
 * Global error handler for Express application
 */

/**
 * Global error handling middleware
 */
function errorHandler(err, req, res, next) {
  // Log error details server-side
  console.error('Error occurred:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method
  });

  // Determine status code
  const statusCode = err.statusCode || 500;

  // Sanitize error message for client
  let clientMessage = err.message;
  
  // Don't expose internal errors to client
  if (statusCode === 500) {
    clientMessage = 'An internal server error occurred';
  }

  // Ensure no sensitive data in error response
  // Remove any password mentions
  if (clientMessage.toLowerCase().includes('password') && !clientMessage.includes('Password')) {
    clientMessage = 'Authentication error occurred';
  }

  // Send error response
  res.status(statusCode).json({
    error: clientMessage,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
}

/**
 * 404 Not Found handler
 */
function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'Route not found',
    path: req.path
  });
}

module.exports = {
  errorHandler,
  notFoundHandler
};
