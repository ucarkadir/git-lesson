/**
 * User Service - Handles all user-related operations
 * @class UserService
 * @description Provides methods for user management including CRUD operations
 */

const { Logger } = require('../utils/Logger');
const { ValidationUtils } = require('../utils/ValidationUtils');

class UserService {
  constructor() {
    this.users = new Map();
    this.logger = new Logger();
    this.nextId = 1;
  }

  /**
   * Get all users
   * @async
   * @function getAllUsers
   * @returns {Promise<Array<User>>} Array of all users
   * @example
   * const userService = new UserService();
   * const users = await userService.getAllUsers();
   * console.log(users); // [{ id: 1, name: 'John', email: 'john@example.com', age: 30 }]
   */
  async getAllUsers() {
    this.logger.info('Fetching all users');
    return Array.from(this.users.values());
  }

  /**
   * Get user by ID
   * @async
   * @function getUserById
   * @param {string|number} id - User ID
   * @returns {Promise<User|null>} User object or null if not found
   * @throws {Error} When ID is invalid
   * @example
   * const user = await userService.getUserById(1);
   * if (user) {
   *   console.log(user.name); // 'John'
   * }
   */
  async getUserById(id) {
    if (!ValidationUtils.isValidId(id)) {
      throw new Error('Invalid user ID');
    }
    
    this.logger.info(`Fetching user with ID: ${id}`);
    return this.users.get(parseInt(id)) || null;
  }

  /**
   * Create a new user
   * @async
   * @function createUser
   * @param {Object} userData - User data
   * @param {string} userData.name - User's name
   * @param {string} userData.email - User's email
   * @param {number} userData.age - User's age
   * @returns {Promise<User>} Created user object
   * @throws {Error} When user data is invalid
   * @example
   * const newUser = await userService.createUser({
   *   name: 'Jane Doe',
   *   email: 'jane@example.com',
   *   age: 25
   * });
   * console.log(newUser.id); // 1
   */
  async createUser(userData) {
    const { name, email, age } = userData;
    
    // Validate required fields
    if (!name || !email || !age) {
      throw new Error('Name, email, and age are required');
    }
    
    // Check if email already exists
    const existingUser = Array.from(this.users.values())
      .find(user => user.email === email);
    
    if (existingUser) {
      throw new Error('User with this email already exists');
    }
    
    const user = {
      id: this.nextId++,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      age: parseInt(age),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.users.set(user.id, user);
    this.logger.info(`Created user with ID: ${user.id}`);
    
    return user;
  }

  /**
   * Update an existing user
   * @async
   * @function updateUser
   * @param {string|number} id - User ID
   * @param {Object} updateData - Data to update
   * @param {string} [updateData.name] - New name
   * @param {string} [updateData.email] - New email
   * @param {number} [updateData.age] - New age
   * @returns {Promise<User|null>} Updated user or null if not found
   * @throws {Error} When ID is invalid or update data is invalid
   * @example
   * const updatedUser = await userService.updateUser(1, {
   *   name: 'John Smith',
   *   age: 31
   * });
   */
  async updateUser(id, updateData) {
    if (!ValidationUtils.isValidId(id)) {
      throw new Error('Invalid user ID');
    }
    
    const user = this.users.get(parseInt(id));
    if (!user) {
      return null;
    }
    
    // Update only provided fields
    Object.keys(updateData).forEach(key => {
      if (updateData[key] !== undefined) {
        user[key] = updateData[key];
      }
    });
    
    user.updatedAt = new Date().toISOString();
    this.users.set(user.id, user);
    
    this.logger.info(`Updated user with ID: ${id}`);
    return user;
  }

  /**
   * Delete a user
   * @async
   * @function deleteUser
   * @param {string|number} id - User ID
   * @returns {Promise<boolean>} True if user was deleted, false if not found
   * @throws {Error} When ID is invalid
   * @example
   * const deleted = await userService.deleteUser(1);
   * if (deleted) {
   *   console.log('User deleted successfully');
   * }
   */
  async deleteUser(id) {
    if (!ValidationUtils.isValidId(id)) {
      throw new Error('Invalid user ID');
    }
    
    const userId = parseInt(id);
    const user = this.users.get(userId);
    
    if (!user) {
      return false;
    }
    
    this.users.delete(userId);
    this.logger.info(`Deleted user with ID: ${id}`);
    return true;
  }

  /**
   * Search users by criteria
   * @async
   * @function searchUsers
   * @param {Object} criteria - Search criteria
   * @param {string} [criteria.name] - Name to search for
   * @param {string} [criteria.email] - Email to search for
   * @param {number} [criteria.minAge] - Minimum age
   * @param {number} [criteria.maxAge] - Maximum age
   * @returns {Promise<Array<User>>} Array of matching users
   * @example
   * const users = await userService.searchUsers({
   *   minAge: 18,
   *   maxAge: 65
   * });
   */
  async searchUsers(criteria = {}) {
    this.logger.info('Searching users with criteria:', criteria);
    
    let results = Array.from(this.users.values());
    
    if (criteria.name) {
      results = results.filter(user => 
        user.name.toLowerCase().includes(criteria.name.toLowerCase())
      );
    }
    
    if (criteria.email) {
      results = results.filter(user => 
        user.email.toLowerCase().includes(criteria.email.toLowerCase())
      );
    }
    
    if (criteria.minAge !== undefined) {
      results = results.filter(user => user.age >= criteria.minAge);
    }
    
    if (criteria.maxAge !== undefined) {
      results = results.filter(user => user.age <= criteria.maxAge);
    }
    
    return results;
  }
}

module.exports = { UserService };