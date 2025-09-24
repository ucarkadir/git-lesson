/**
 * Main entry point for the application
 * @fileoverview Application entry point with server initialization
 */

const express = require('express');
const { UserService } = require('./services/UserService');
const { ProductService } = require('./services/ProductService');
const { AuthMiddleware } = require('./middleware/AuthMiddleware');
const { ValidationUtils } = require('./utils/ValidationUtils');
const { Logger } = require('./utils/Logger');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(AuthMiddleware.authenticate);

// Initialize services
const userService = new UserService();
const productService = new ProductService();
const logger = new Logger();

/**
 * Health check endpoint
 * @route GET /health
 * @returns {Object} Server status information
 */
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

/**
 * Get all users
 * @route GET /api/users
 * @returns {Array<User>} List of all users
 */
app.get('/api/users', async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (error) {
    logger.error('Failed to fetch users:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * Create a new user
 * @route POST /api/users
 * @param {Object} req.body - User data
 * @param {string} req.body.name - User's name
 * @param {string} req.body.email - User's email
 * @param {number} req.body.age - User's age
 * @returns {Object} Created user data
 */
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, age } = req.body;
    
    // Validate input
    if (!ValidationUtils.isValidEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }
    
    if (!ValidationUtils.isValidAge(age)) {
      return res.status(400).json({ error: 'Age must be between 1 and 120' });
    }
    
    const user = await userService.createUser({ name, email, age });
    res.status(201).json(user);
  } catch (error) {
    logger.error('Failed to create user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * Get user by ID
 * @route GET /api/users/:id
 * @param {string} req.params.id - User ID
 * @returns {Object} User data
 */
app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    logger.error('Failed to fetch user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * Get all products
 * @route GET /api/products
 * @param {string} req.query.category - Filter by category
 * @param {number} req.query.limit - Limit number of results
 * @returns {Array<Product>} List of products
 */
app.get('/api/products', async (req, res) => {
  try {
    const { category, limit } = req.query;
    const products = await productService.getProducts({ category, limit });
    res.json(products);
  } catch (error) {
    logger.error('Failed to fetch products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Start server
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});