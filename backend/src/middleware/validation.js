/**
 * Validation Middleware
 * Validates request data for registration and login
 */

/**
 * Validate registration/login request body
 */
function validateAuth(req, res, next) {
  const { username, password } = req.body;
  const errors = [];

  // Check if fields are present
  if (!username) {
    errors.push('Username is required');
  }
  if (!password) {
    errors.push('Password is required');
  }

  // If basic validation fails, return early
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  // Trim whitespace from username
  req.body.username = username.trim();

  // Validate username format
  if (req.body.username.length < 3) {
    errors.push('Username must be at least 3 characters long');
  }
  if (req.body.username.length > 50) {
    errors.push('Username must be at most 50 characters long');
  }
  
  // Check for alphanumeric + underscore only
  const usernameRegex = /^[a-zA-Z0-9_]+$/;
  if (!usernameRegex.test(req.body.username)) {
    errors.push('Username can only contain letters, numbers, and underscores');
  }

  // Validate password length
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  if (password.length > 128) {
    errors.push('Password must be at most 128 characters long');
  }

  // If validation fails, return errors
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  next();
}

module.exports = {
  validateAuth
};
