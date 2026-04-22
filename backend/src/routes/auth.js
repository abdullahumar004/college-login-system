/**
 * Authentication Routes
 * Handles user registration and login
 */

const express = require('express');
const router = express.Router();
const { hashPassword, verifyPassword } = require('../services/password');
const { generateToken } = require('../services/token');
const { createUser, getUserByUsername } = require('../services/user');
const { validateAuth } = require('../middleware/validation');

/**
 * POST /api/register
 * Register a new user
 */
router.post('/register', validateAuth, async (req, res, next) => {
  const { username, password } = req.body;

  try {
    // Check if username already exists
    const existingUser = await getUserByUsername(username);
    if (existingUser) {
      return res.status(409).json({ error: 'Username already exists' });
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Create user in database
    const user = await createUser(username, passwordHash);

    // Log successful registration
    console.log('User registered successfully:', { userId: user.id, username: user.username });

    // Return success response
    res.status(201).json({
      message: 'User registered successfully',
      userId: user.id
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/login
 * Authenticate user and return JWT token
 */
router.post('/login', validateAuth, async (req, res, next) => {
  const { username, password } = req.body;

  try {
    // Get user by username
    const user = await getUserByUsername(username);
    
    if (!user) {
      // Log failed attempt
      console.log('Login failed: User not found', { username });
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password
    const isPasswordValid = await verifyPassword(password, user.password_hash);
    
    if (!isPasswordValid) {
      // Log failed attempt
      console.log('Login failed: Invalid password', { username });
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = generateToken(user.id);

    // Log successful login
    console.log('User logged in successfully:', { userId: user.id, username: user.username });

    // Return token and user data
    res.status(200).json({
      token,
      user: {
        id: user.id,
        username: user.username
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
