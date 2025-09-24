/**
 * Validation Utilities - Common validation functions
 * @class ValidationUtils
 * @description Provides static methods for data validation
 */

class ValidationUtils {
  /**
   * Validate email format
   * @static
   * @function isValidEmail
   * @param {string} email - Email address to validate
   * @returns {boolean} True if email is valid
   * @example
   * ValidationUtils.isValidEmail('user@example.com'); // true
   * ValidationUtils.isValidEmail('invalid-email'); // false
   */
  static isValidEmail(email) {
    if (typeof email !== 'string') return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Validate age range
   * @static
   * @function isValidAge
   * @param {number} age - Age to validate
   * @returns {boolean} True if age is valid (1-120)
   * @example
   * ValidationUtils.isValidAge(25); // true
   * ValidationUtils.isValidAge(150); // false
   */
  static isValidAge(age) {
    const numAge = parseInt(age);
    return !isNaN(numAge) && numAge >= 1 && numAge <= 120;
  }

  /**
   * Validate ID format
   * @static
   * @function isValidId
   * @param {string|number} id - ID to validate
   * @returns {boolean} True if ID is valid
   * @example
   * ValidationUtils.isValidId('123'); // true
   * ValidationUtils.isValidId(456); // true
   * ValidationUtils.isValidId('abc'); // false
   */
  static isValidId(id) {
    if (typeof id === 'number') return id > 0;
    if (typeof id === 'string') {
      const numId = parseInt(id);
      return !isNaN(numId) && numId > 0;
    }
    return false;
  }

  /**
   * Validate price format
   * @static
   * @function isValidPrice
   * @param {number} price - Price to validate
   * @returns {boolean} True if price is valid (positive number)
   * @example
   * ValidationUtils.isValidPrice(29.99); // true
   * ValidationUtils.isValidPrice(-10); // false
   */
  static isValidPrice(price) {
    const numPrice = parseFloat(price);
    return !isNaN(numPrice) && numPrice > 0;
  }

  /**
   * Validate stock quantity
   * @static
   * @function isValidStock
   * @param {number} stock - Stock quantity to validate
   * @returns {boolean} True if stock is valid (non-negative integer)
   * @example
   * ValidationUtils.isValidStock(50); // true
   * ValidationUtils.isValidStock(-5); // false
   */
  static isValidStock(stock) {
    const numStock = parseInt(stock);
    return !isNaN(numStock) && numStock >= 0 && Number.isInteger(numStock);
  }

  /**
   * Validate required fields in object
   * @static
   * @function validateRequiredFields
   * @param {Object} obj - Object to validate
   * @param {Array<string>} requiredFields - Array of required field names
   * @returns {Object} Validation result with isValid and missingFields
   * @example
   * const result = ValidationUtils.validateRequiredFields(
   *   { name: 'John', age: 25 },
   *   ['name', 'email', 'age']
   * );
   * console.log(result.isValid); // false
   * console.log(result.missingFields); // ['email']
   */
  static validateRequiredFields(obj, requiredFields) {
    const missingFields = requiredFields.filter(field => 
      obj[field] === undefined || obj[field] === null || obj[field] === ''
    );
    
    return {
      isValid: missingFields.length === 0,
      missingFields
    };
  }

  /**
   * Sanitize string input
   * @static
   * @function sanitizeString
   * @param {string} str - String to sanitize
   * @param {number} [maxLength=255] - Maximum length
   * @returns {string} Sanitized string
   * @example
   * ValidationUtils.sanitizeString('  Hello World  '); // 'Hello World'
   * ValidationUtils.sanitizeString('<script>alert("xss")</script>'); // 'scriptalert("xss")/script'
   */
  static sanitizeString(str, maxLength = 255) {
    if (typeof str !== 'string') return '';
    
    return str
      .trim()
      .replace(/[<>]/g, '') // Remove potential HTML tags
      .substring(0, maxLength);
  }

  /**
   * Validate phone number format
   * @static
   * @function isValidPhoneNumber
   * @param {string} phone - Phone number to validate
   * @returns {boolean} True if phone number is valid
   * @example
   * ValidationUtils.isValidPhoneNumber('+1-555-123-4567'); // true
   * ValidationUtils.isValidPhoneNumber('555-123-4567'); // true
   * ValidationUtils.isValidPhoneNumber('invalid'); // false
   */
  static isValidPhoneNumber(phone) {
    if (typeof phone !== 'string') return false;
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    return phoneRegex.test(cleanPhone);
  }

  /**
   * Validate URL format
   * @static
   * @function isValidUrl
   * @param {string} url - URL to validate
   * @returns {boolean} True if URL is valid
   * @example
   * ValidationUtils.isValidUrl('https://example.com'); // true
   * ValidationUtils.isValidUrl('not-a-url'); // false
   */
  static isValidUrl(url) {
    if (typeof url !== 'string') return false;
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
}

module.exports = { ValidationUtils };