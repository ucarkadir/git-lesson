/**
 * Product Service - Handles all product-related operations
 * @class ProductService
 * @description Provides methods for product management including inventory and catalog operations
 */

const { Logger } = require('../utils/Logger');
const { ValidationUtils } = require('../utils/ValidationUtils');

class ProductService {
  constructor() {
    this.products = new Map();
    this.logger = new Logger();
    this.nextId = 1;
    this.initializeSampleProducts();
  }

  /**
   * Initialize sample products for demonstration
   * @private
   * @function initializeSampleProducts
   */
  initializeSampleProducts() {
    const sampleProducts = [
      {
        name: 'Laptop Pro',
        description: 'High-performance laptop for professionals',
        price: 1299.99,
        category: 'Electronics',
        stock: 50,
        sku: 'LAPTOP-PRO-001'
      },
      {
        name: 'Wireless Headphones',
        description: 'Noise-cancelling wireless headphones',
        price: 299.99,
        category: 'Electronics',
        stock: 100,
        sku: 'HEADPHONES-WIRELESS-001'
      },
      {
        name: 'Coffee Maker',
        description: 'Automatic coffee maker with timer',
        price: 89.99,
        category: 'Appliances',
        stock: 25,
        sku: 'COFFEE-MAKER-AUTO-001'
      }
    ];

    sampleProducts.forEach(productData => {
      const product = {
        id: this.nextId++,
        ...productData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      this.products.set(product.id, product);
    });
  }

  /**
   * Get all products with optional filtering
   * @async
   * @function getProducts
   * @param {Object} [options] - Filter options
   * @param {string} [options.category] - Filter by category
   * @param {number} [options.limit] - Limit number of results
   * @param {number} [options.minPrice] - Minimum price filter
   * @param {number} [options.maxPrice] - Maximum price filter
   * @param {boolean} [options.inStock] - Only return products in stock
   * @returns {Promise<Array<Product>>} Array of products
   * @example
   * // Get all electronics
   * const electronics = await productService.getProducts({ category: 'Electronics' });
   * 
   * // Get products under $100
   * const affordable = await productService.getProducts({ maxPrice: 100 });
   * 
   * // Get only in-stock products, limited to 10
   * const available = await productService.getProducts({ inStock: true, limit: 10 });
   */
  async getProducts(options = {}) {
    this.logger.info('Fetching products with options:', options);
    
    let results = Array.from(this.products.values());
    
    // Apply filters
    if (options.category) {
      results = results.filter(product => 
        product.category.toLowerCase() === options.category.toLowerCase()
      );
    }
    
    if (options.minPrice !== undefined) {
      results = results.filter(product => product.price >= options.minPrice);
    }
    
    if (options.maxPrice !== undefined) {
      results = results.filter(product => product.price <= options.maxPrice);
    }
    
    if (options.inStock) {
      results = results.filter(product => product.stock > 0);
    }
    
    // Apply limit
    if (options.limit) {
      results = results.slice(0, parseInt(options.limit));
    }
    
    return results;
  }

  /**
   * Get product by ID
   * @async
   * @function getProductById
   * @param {string|number} id - Product ID
   * @returns {Promise<Product|null>} Product object or null if not found
   * @throws {Error} When ID is invalid
   * @example
   * const product = await productService.getProductById(1);
   * if (product) {
   *   console.log(product.name); // 'Laptop Pro'
   * }
   */
  async getProductById(id) {
    if (!ValidationUtils.isValidId(id)) {
      throw new Error('Invalid product ID');
    }
    
    this.logger.info(`Fetching product with ID: ${id}`);
    return this.products.get(parseInt(id)) || null;
  }

  /**
   * Create a new product
   * @async
   * @function createProduct
   * @param {Object} productData - Product data
   * @param {string} productData.name - Product name
   * @param {string} productData.description - Product description
   * @param {number} productData.price - Product price
   * @param {string} productData.category - Product category
   * @param {number} productData.stock - Initial stock quantity
   * @param {string} productData.sku - Product SKU
   * @returns {Promise<Product>} Created product object
   * @throws {Error} When product data is invalid
   * @example
   * const newProduct = await productService.createProduct({
   *   name: 'Smartphone',
   *   description: 'Latest model smartphone',
   *   price: 799.99,
   *   category: 'Electronics',
   *   stock: 30,
   *   sku: 'PHONE-SMART-001'
   * });
   */
  async createProduct(productData) {
    const { name, description, price, category, stock, sku } = productData;
    
    // Validate required fields
    if (!name || !description || price === undefined || !category || stock === undefined || !sku) {
      throw new Error('All product fields are required');
    }
    
    // Validate price
    if (!ValidationUtils.isValidPrice(price)) {
      throw new Error('Price must be a positive number');
    }
    
    // Validate stock
    if (!ValidationUtils.isValidStock(stock)) {
      throw new Error('Stock must be a non-negative integer');
    }
    
    // Check if SKU already exists
    const existingProduct = Array.from(this.products.values())
      .find(product => product.sku === sku);
    
    if (existingProduct) {
      throw new Error('Product with this SKU already exists');
    }
    
    const product = {
      id: this.nextId++,
      name: name.trim(),
      description: description.trim(),
      price: parseFloat(price),
      category: category.trim(),
      stock: parseInt(stock),
      sku: sku.trim().toUpperCase(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.products.set(product.id, product);
    this.logger.info(`Created product with ID: ${product.id}`);
    
    return product;
  }

  /**
   * Update product stock
   * @async
   * @function updateStock
   * @param {string|number} id - Product ID
   * @param {number} newStock - New stock quantity
   * @returns {Promise<Product|null>} Updated product or null if not found
   * @throws {Error} When ID is invalid or stock is invalid
   * @example
   * const updatedProduct = await productService.updateStock(1, 75);
   * console.log(updatedProduct.stock); // 75
   */
  async updateStock(id, newStock) {
    if (!ValidationUtils.isValidId(id)) {
      throw new Error('Invalid product ID');
    }
    
    if (!ValidationUtils.isValidStock(newStock)) {
      throw new Error('Stock must be a non-negative integer');
    }
    
    const product = this.products.get(parseInt(id));
    if (!product) {
      return null;
    }
    
    product.stock = parseInt(newStock);
    product.updatedAt = new Date().toISOString();
    this.products.set(product.id, product);
    
    this.logger.info(`Updated stock for product ${id} to ${newStock}`);
    return product;
  }

  /**
   * Get products by category
   * @async
   * @function getProductsByCategory
   * @param {string} category - Product category
   * @returns {Promise<Array<Product>>} Array of products in the category
   * @example
   * const electronics = await productService.getProductsByCategory('Electronics');
   * console.log(electronics.length); // Number of electronics products
   */
  async getProductsByCategory(category) {
    this.logger.info(`Fetching products in category: ${category}`);
    return Array.from(this.products.values())
      .filter(product => product.category.toLowerCase() === category.toLowerCase());
  }

  /**
   * Get low stock products
   * @async
   * @function getLowStockProducts
   * @param {number} [threshold=10] - Stock threshold
   * @returns {Promise<Array<Product>>} Array of products with low stock
   * @example
   * const lowStock = await productService.getLowStockProducts(5);
   * console.log(`Found ${lowStock.length} products with low stock`);
   */
  async getLowStockProducts(threshold = 10) {
    this.logger.info(`Fetching products with stock below ${threshold}`);
    return Array.from(this.products.values())
      .filter(product => product.stock <= threshold);
  }
}

module.exports = { ProductService };