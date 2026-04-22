/**
 * User Routes
 * Handles authenticated user operations
 */

const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { getUserById } = require('../services/user');

/**
 * GET /api/user
 * Get authenticated user information
 */
router.get('/user', authenticate, async (req, res, next) => {
  try {
    // Get user ID from authenticated request
    const userId = req.userId;

    // Retrieve user from database
    const user = await getUserById(userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Return user data (excluding password hash)
    res.status(200).json({
      id: user.id,
      username: user.username,
      createdAt: user.created_at
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
