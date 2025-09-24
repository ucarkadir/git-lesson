# API Usage Examples

Comprehensive examples for all APIs and services.

## JavaScript Services

### UserService Examples

```javascript
const { UserService } = require('./src/services/UserService');

const userService = new UserService();

// Create multiple users
const users = await Promise.all([
  userService.createUser({ name: 'Alice', email: 'alice@example.com', age: 28 }),
  userService.createUser({ name: 'Bob', email: 'bob@example.com', age: 35 }),
  userService.createUser({ name: 'Charlie', email: 'charlie@example.com', age: 42 })
]);

// Search users by age range
const youngUsers = await userService.searchUsers({ minAge: 18, maxAge: 30 });
const seniorUsers = await userService.searchUsers({ minAge: 50 });

// Update user information
const updatedUser = await userService.updateUser(1, { 
  name: 'Alice Smith',
  age: 29 
});

// Batch operations
const allUsers = await userService.getAllUsers();
const usersToUpdate = allUsers.filter(user => user.age > 40);
for (const user of usersToUpdate) {
  await userService.updateUser(user.id, { age: user.age + 1 });
}
```

### ProductService Examples

```javascript
const { ProductService } = require('./src/services/ProductService');

const productService = new ProductService();

// Get products with complex filtering
const electronics = await productService.getProducts({
  category: 'Electronics',
  inStock: true,
  limit: 5
});

// Create product with validation
const newProduct = await productService.createProduct({
  name: 'Gaming Laptop',
  description: 'High-performance gaming laptop',
  price: 1999.99,
  category: 'Electronics',
  stock: 25,
  sku: 'GAMING-LAPTOP-001'
});

// Monitor low stock
const lowStockProducts = await productService.getLowStockProducts(10);
console.log(`Found ${lowStockProducts.length} products with low stock`);

// Update stock levels
for (const product of lowStockProducts) {
  await productService.updateStock(product.id, product.stock + 50);
}
```

### Logger Examples

```javascript
const { Logger } = require('./src/utils/Logger');

// Create logger with context
const logger = new Logger('info');
const userLogger = logger.child({ userId: 123, sessionId: 'abc123' });

// Different log levels
logger.error('Database connection failed', { error: 'Connection timeout' });
logger.warn('Deprecated API used', { endpoint: '/api/v1/users' });
logger.info('User logged in', { userId: 123, timestamp: new Date() });
logger.debug('Processing request', { requestId: 'req-456' });

// Context-aware logging
userLogger.info('User action performed'); // Includes userId and sessionId
userLogger.error('Action failed', { action: 'update_profile' });
```

### ValidationUtils Examples

```javascript
const { ValidationUtils } = require('./src/utils/ValidationUtils');

// Validate user input
const userData = {
  name: 'John Doe',
  email: 'john@example.com',
  age: 30,
  phone: '+1-555-123-4567'
};

// Check individual fields
const isValidEmail = ValidationUtils.isValidEmail(userData.email);
const isValidAge = ValidationUtils.isValidAge(userData.age);
const isValidPhone = ValidationUtils.isValidPhoneNumber(userData.phone);

// Validate required fields
const validation = ValidationUtils.validateRequiredFields(
  userData,
  ['name', 'email', 'age', 'phone']
);

if (!validation.isValid) {
  console.log('Missing fields:', validation.missingFields);
}

// Sanitize input
const sanitizedName = ValidationUtils.sanitizeString(userData.name, 50);
const sanitizedEmail = ValidationUtils.sanitizeString(userData.email);
```

## Express.js API Examples

### Authentication Examples

```javascript
// Middleware setup
app.use(AuthMiddleware.cors({
  origin: ['https://example.com'],
  credentials: true
}));

app.use(AuthMiddleware.rateLimit(100, 15 * 60 * 1000)); // 100 requests per 15 minutes
app.use(AuthMiddleware.authenticate);

// Admin-only routes
app.delete('/api/users/:id', 
  AuthMiddleware.requireAdmin,
  async (req, res) => {
    // Only admins can delete users
  }
);

// Optional authentication
app.get('/api/public-data', 
  AuthMiddleware.optionalAuth,
  (req, res) => {
    const isAuthenticated = !!req.user;
    res.json({ 
      data: 'public data',
      user: isAuthenticated ? req.user : null
    });
  }
);
```

### API Endpoint Examples

```bash
# Health check
curl http://localhost:3000/health

# Create user with validation
curl -X POST \
  -H "Authorization: Bearer valid-token" \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","age":25}' \
  http://localhost:3000/api/users

# Get users with error handling
curl -H "Authorization: Bearer valid-token" \
  http://localhost:3000/api/users

# Get products with filtering
curl -H "Authorization: Bearer valid-token" \
  "http://localhost:3000/api/products?category=Electronics&limit=5"

# Error responses
curl -H "Authorization: Bearer invalid-token" \
  http://localhost:3000/api/users
# Returns: {"error":"Invalid token","code":"INVALID_TOKEN"}
```

## Python Data Processing Examples

### JSON Processing

```python
from src.api.data_processor import DataProcessor

processor = DataProcessor({
    'cache_size': 200,
    'timeout': 60,
    'parallel_workers': 8
})

# Process JSON with transformations
json_data = '''
{
  "users": [
    {"name": "John", "age": 30, "department": "Engineering"},
    {"name": "Jane", "age": 25, "department": "Marketing"},
    {"name": "Bob", "age": 35, "department": "Engineering"}
  ]
}
'''

# Add computed fields
def add_seniority(record):
    if record['age'] > 30:
        record['seniority'] = 'Senior'
    else:
        record['seniority'] = 'Junior'
    return record

result = processor.process_json_data(
    json_data,
    transformations=[add_seniority],
    validate=True
)

if result.success:
    print(f"Processed {len(result.data['users'])} users")
    for user in result.data['users']:
        print(f"{user['name']}: {user['seniority']}")
```

### CSV Processing

```python
# Process CSV with column mapping
result = processor.process_csv_data(
    'employees.csv',
    delimiter=',',
    column_mapping={
        'emp_name': 'name',
        'emp_age': 'age',
        'dept': 'department'
    }
)

if result.success:
    print(f"Processed {len(result.data)} rows")
    
    # Filter and process data
    engineering = [row for row in result.data if row['department'] == 'Engineering']
    print(f"Found {len(engineering)} engineering employees")
```

### Data Aggregation

```python
# Complex aggregation example
data = [
    {'department': 'Engineering', 'salary': 80000, 'level': 'Senior'},
    {'department': 'Engineering', 'salary': 60000, 'level': 'Junior'},
    {'department': 'Marketing', 'salary': 55000, 'level': 'Junior'},
    {'department': 'Marketing', 'salary': 70000, 'level': 'Senior'},
    {'department': 'Sales', 'salary': 45000, 'level': 'Junior'},
    {'department': 'Sales', 'salary': 65000, 'level': 'Senior'}
]

# Aggregate by department
result = processor.aggregate_data(
    data,
    group_by='department',
    aggregations={
        'salary': 'mean',
        'level': 'count'
    }
)

if result.success:
    for dept in result.data:
        print(f"{dept['department']}: ${dept['salary']:.0f} avg salary, {dept['level']} employees")
```

### Error Handling

```python
# Comprehensive error handling
def process_data_safely(processor, data):
    try:
        result = processor.process_json_data(data)
        
        if not result.success:
            print(f"Processing failed: {result.errors}")
            return None
            
        if result.errors:
            print(f"Warnings: {result.errors}")
            
        return result.data
        
    except Exception as e:
        print(f"Unexpected error: {e}")
        return None

# Usage
data = '{"invalid": json}'  # Invalid JSON
result = process_data_safely(processor, data)
```

## Advanced Patterns

### Service Composition

```javascript
// Combine multiple services
class ApplicationService {
  constructor() {
    this.userService = new UserService();
    this.productService = new ProductService();
    this.logger = new Logger();
  }

  async createUserWithPreferences(userData, preferences) {
    try {
      // Create user
      const user = await this.userService.createUser(userData);
      
      // Create user preferences (simulated)
      const userPrefs = {
        userId: user.id,
        preferences: preferences,
        createdAt: new Date().toISOString()
      };
      
      this.logger.info('User created with preferences', { userId: user.id });
      
      return { user, preferences: userPrefs };
    } catch (error) {
      this.logger.error('Failed to create user with preferences', { error: error.message });
      throw error;
    }
  }

  async getUserDashboard(userId) {
    const user = await this.userService.getUserById(userId);
    const products = await this.productService.getProducts({ limit: 10 });
    
    return {
      user,
      recentProducts: products,
      stats: {
        totalProducts: products.length,
        userAge: user.age
      }
    };
  }
}
```

### Middleware Chaining

```javascript
// Custom middleware
const requestLogger = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
  });
  
  next();
};

// Chain multiple middleware
app.use(requestLogger);
app.use(AuthMiddleware.cors());
app.use(AuthMiddleware.rateLimit(50, 5 * 60 * 1000)); // 50 requests per 5 minutes
app.use(AuthMiddleware.authenticate);
```

### Error Handling Patterns

```javascript
// Global error handler
app.use((error, req, res, next) => {
  const logger = new Logger();
  
  logger.error('Unhandled error', {
    error: error.message,
    stack: error.stack,
    url: req.url,
    method: req.method
  });
  
  res.status(500).json({
    error: 'Internal server error',
    code: 'INTERNAL_ERROR',
    requestId: req.id
  });
});

// Async error wrapper
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Usage
app.get('/api/users', asyncHandler(async (req, res) => {
  const users = await userService.getAllUsers();
  res.json(users);
}));
```

These examples demonstrate real-world usage patterns for all the APIs and services. Each example includes error handling, best practices, and advanced patterns for production use.