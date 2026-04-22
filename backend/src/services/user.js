/**
 * User Service
 * Database operations for user management
 */

const db = require('./database');

/**
 * Create a new user in the database
 * @param {string} username - Username
 * @param {string} passwordHash - Hashed password
 * @returns {Promise<Object>} Created user object
 */
async function createUser(username, passwordHash) {
  const query = `
    INSERT INTO users (username, password_hash)
    VALUES ($1, $2)
    RETURNING id, username, created_at
  `;
  
  try {
    const result = await db.query(query, [username, passwordHash]);
    return result.rows[0];
  } catch (error) {
    // Check for unique constraint violation
    if (error.code === '23505') {
      throw new Error('Username already exists');
    }
    console.error('Create user error:', error.message);
    throw new Error('Failed to create user');
  }
}

/**
 * Get user by username
 * @param {string} username - Username to search for
 * @returns {Promise<Object|null>} User object or null if not found
 */
async function getUserByUsername(username) {
  const query = `
    SELECT id, username, password_hash, created_at
    FROM users
    WHERE username = $1
  `;
  
  try {
    const result = await db.query(query, [username]);
    return result.rows[0] || null;
  } catch (error) {
    console.error('Get user by username error:', error.message);
    throw new Error('Failed to retrieve user');
  }
}

/**
 * Get user by ID
 * @param {number} userId - User ID
 * @returns {Promise<Object|null>} User object or null if not found
 */
async function getUserById(userId) {
  const query = `
    SELECT id, username, created_at
    FROM users
    WHERE id = $1
  `;
  
  try {
    const result = await db.query(query, [userId]);
    return result.rows[0] || null;
  } catch (error) {
    console.error('Get user by ID error:', error.message);
    throw new Error('Failed to retrieve user');
  }
}

module.exports = {
  createUser,
  getUserByUsername,
  getUserById
};
