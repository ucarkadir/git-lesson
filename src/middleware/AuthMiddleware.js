/**
 * Authentication Middleware - Handles request authentication
 * @class AuthMiddleware
 * @description Provides authentication and authorization middleware functions
 */

const { Logger } = require('../utils/Logger');

class AuthMiddleware {
  constructor() {
    this.logger = new Logger();
  }

  /**
   * Authenticate request middleware
   * @static
   * @function authenticate
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   * @returns {void}
   * @example
   * // Use as middleware
   * app.use(AuthMiddleware.authenticate);
   * 
   * // Or for specific routes
   * app.get('/protected', AuthMiddleware.authenticate, (req, res) => {
   *   res.json({ message: 'Protected resource' });
   * });
   */
  static authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({ 
        error: 'Authorization header required',
        code: 'MISSING_AUTH_HEADER'
      });
    }
    
    const token = authHeader.startsWith('Bearer ') 
      ? authHeader.slice(7) 
      : authHeader;
    
    if (!token) {
      return res.status(401).json({ 
        error: 'Invalid authorization format',
        code: 'INVALID_AUTH_FORMAT'
      });
    }
    
    // Simple token validation (in real app, validate JWT or check database)
    if (token === 'valid-token' || token === 'admin-token') {
      req.user = {
        id: token === 'admin-token' ? 'admin' : 'user',
        role: token === 'admin-token' ? 'admin' : 'user'
      };
      next();
    } else {
      return res.status(401).json({ 
        error: 'Invalid token',
        code: 'INVALID_TOKEN'
      });
    }
  }

  /**
   * Require admin role middleware
   * @static
   * @function requireAdmin
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   * @returns {void}
   * @example
   * app.delete('/api/users/:id', 
   *   AuthMiddleware.authenticate,
   *   AuthMiddleware.requireAdmin,
   *   (req, res) => {
   *     // Only admins can delete users
   *   }
   * );
   */
  static requireAdmin(req, res, next) {
    if (!req.user) {
      return res.status(401).json({ 
        error: 'Authentication required',
        code: 'AUTH_REQUIRED'
      });
    }
    
    if (req.user.role !== 'admin') {
      return res.status(403).json({ 
        error: 'Admin access required',
        code: 'ADMIN_REQUIRED'
      });
    }
    
    next();
  }

  /**
   * Optional authentication middleware
   * @static
   * @function optionalAuth
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   * @returns {void}
   * @example
   * app.get('/api/public-data', 
   *   AuthMiddleware.optionalAuth,
   *   (req, res) => {
   *     // Works for both authenticated and anonymous users
   *     const isAuthenticated = !!req.user;
   *   }
   * );
   */
  static optionalAuth(req, res, next) {
    const authHeader = req.headers.authorization;
    
    if (authHeader) {
      const token = authHeader.startsWith('Bearer ') 
        ? authHeader.slice(7) 
        : authHeader;
      
      if (token === 'valid-token' || token === 'admin-token') {
        req.user = {
          id: token === 'admin-token' ? 'admin' : 'user',
          role: token === 'admin-token' ? 'admin' : 'user'
        };
      }
    }
    
    next();
  }

  /**
   * Rate limiting middleware
   * @static
   * @function rateLimit
   * @param {number} maxRequests - Maximum requests per window
   * @param {number} windowMs - Time window in milliseconds
   * @returns {Function} Middleware function
   * @example
   * app.use('/api/', AuthMiddleware.rateLimit(100, 15 * 60 * 1000)); // 100 requests per 15 minutes
   */
  static rateLimit(maxRequests = 100, windowMs = 15 * 60 * 1000) {
    const requests = new Map();
    
    return (req, res, next) => {
      const clientId = req.ip || req.connection.remoteAddress;
      const now = Date.now();
      
      if (!requests.has(clientId)) {
        requests.set(clientId, { count: 1, resetTime: now + windowMs });
        return next();
      }
      
      const clientData = requests.get(clientId);
      
      if (now > clientData.resetTime) {
        clientData.count = 1;
        clientData.resetTime = now + windowMs;
        return next();
      }
      
      if (clientData.count >= maxRequests) {
        return res.status(429).json({
          error: 'Too many requests',
          code: 'RATE_LIMIT_EXCEEDED',
          retryAfter: Math.ceil((clientData.resetTime - now) / 1000)
        });
      }
      
      clientData.count++;
      next();
    };
  }

  /**
   * CORS middleware
   * @static
   * @function cors
   * @param {Object} options - CORS options
   * @returns {Function} Middleware function
   * @example
   * app.use(AuthMiddleware.cors({
   *   origin: ['https://example.com', 'https://app.example.com'],
   *   credentials: true
   * }));
   */
  static cors(options = {}) {
    const defaultOptions = {
      origin: '*',
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: false,
      ...options
    };
    
    return (req, res, next) => {
      const origin = req.headers.origin;
      
      if (defaultOptions.origin === '*' || 
          (Array.isArray(defaultOptions.origin) && defaultOptions.origin.includes(origin)) ||
          defaultOptions.origin === origin) {
        res.header('Access-Control-Allow-Origin', origin || '*');
      }
      
      res.header('Access-Control-Allow-Methods', defaultOptions.methods.join(', '));
      res.header('Access-Control-Allow-Headers', defaultOptions.allowedHeaders.join(', '));
      
      if (defaultOptions.credentials) {
        res.header('Access-Control-Allow-Credentials', 'true');
      }
      
      if (req.method === 'OPTIONS') {
        return res.status(200).end();
      }
      
      next();
    };
  }
}

module.exports = { AuthMiddleware };