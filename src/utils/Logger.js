/**
 * Logger Utility - Simple logging system
 * @class Logger
 * @description Provides logging functionality with different levels
 */

class Logger {
  constructor(level = 'info') {
    this.levels = {
      error: 0,
      warn: 1,
      info: 2,
      debug: 3
    };
    this.currentLevel = this.levels[level] || this.levels.info;
  }

  /**
   * Log error message
   * @function error
   * @param {string} message - Error message
   * @param {...any} args - Additional arguments
   * @example
   * logger.error('Database connection failed');
   * logger.error('User not found:', { userId: 123 });
   */
  error(message, ...args) {
    if (this.currentLevel >= this.levels.error) {
      console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, ...args);
    }
  }

  /**
   * Log warning message
   * @function warn
   * @param {string} message - Warning message
   * @param {...any} args - Additional arguments
   * @example
   * logger.warn('Deprecated API used');
   * logger.warn('Low disk space:', { freeSpace: '1GB' });
   */
  warn(message, ...args) {
    if (this.currentLevel >= this.levels.warn) {
      console.warn(`[WARN] ${new Date().toISOString()} - ${message}`, ...args);
    }
  }

  /**
   * Log info message
   * @function info
   * @param {string} message - Info message
   * @param {...any} args - Additional arguments
   * @example
   * logger.info('Server started on port 3000');
   * logger.info('User created:', { userId: 123, name: 'John' });
   */
  info(message, ...args) {
    if (this.currentLevel >= this.levels.info) {
      console.log(`[INFO] ${new Date().toISOString()} - ${message}`, ...args);
    }
  }

  /**
   * Log debug message
   * @function debug
   * @param {string} message - Debug message
   * @param {...any} args - Additional arguments
   * @example
   * logger.debug('Processing request');
   * logger.debug('Request headers:', headers);
   */
  debug(message, ...args) {
    if (this.currentLevel >= this.levels.debug) {
      console.log(`[DEBUG] ${new Date().toISOString()} - ${message}`, ...args);
    }
  }

  /**
   * Set logging level
   * @function setLevel
   * @param {string} level - Log level ('error', 'warn', 'info', 'debug')
   * @example
   * logger.setLevel('debug'); // Enable all log levels
   * logger.setLevel('error'); // Only show errors
   */
  setLevel(level) {
    if (this.levels.hasOwnProperty(level)) {
      this.currentLevel = this.levels[level];
      this.info(`Log level set to: ${level}`);
    } else {
      this.warn(`Invalid log level: ${level}`);
    }
  }

  /**
   * Create a child logger with context
   * @function child
   * @param {Object} context - Context object to include in logs
   * @returns {Logger} New logger instance with context
   * @example
   * const userLogger = logger.child({ userId: 123 });
   * userLogger.info('User action performed'); // [INFO] ... - User action performed { userId: 123 }
   */
  child(context) {
    const childLogger = new Logger();
    childLogger.currentLevel = this.currentLevel;
    
    // Override log methods to include context
    const originalMethods = ['error', 'warn', 'info', 'debug'];
    originalMethods.forEach(method => {
      const originalMethod = childLogger[method].bind(childLogger);
      childLogger[method] = (message, ...args) => {
        originalMethod(message, ...args, context);
      };
    });
    
    return childLogger;
  }
}

module.exports = { Logger };