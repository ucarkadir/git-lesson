# Comprehensive API Documentation

This document provides comprehensive documentation for all public APIs, functions, and components in the codebase.

## Table of Contents

1. [JavaScript/Node.js APIs](#javascriptnodejs-apis)
   - [UserService](#userservice)
   - [ProductService](#productservice)
   - [AuthMiddleware](#authmiddleware)
   - [Logger](#logger)
   - [ValidationUtils](#validationutils)
2. [React Components](#react-components)
   - [Button Component](#button-component)
   - [Modal Component](#modal-component)
3. [Python APIs](#python-apis)
   - [DataProcessor](#dataprocessor)
4. [Express.js Routes](#expressjs-routes)
5. [Usage Examples](#usage-examples)

---

## JavaScript/Node.js APIs

### UserService

**File:** `src/services/UserService.js`

A comprehensive service class for managing user data with CRUD operations.

#### Constructor

```javascript
new UserService()
```

Creates a new UserService instance with an empty user store.

#### Methods

##### `getAllUsers()`

Retrieves all users from the store.

**Returns:** `Promise<Array<User>>` - Array of all user objects

**Example:**
```javascript
const userService = new UserService();
const users = await userService.getAllUsers();
console.log(users); // [{ id: 1, name: 'John', email: 'john@example.com', age: 30 }]
```

##### `getUserById(id)`

Retrieves a specific user by their ID.

**Parameters:**
- `id` (string|number): User ID to retrieve

**Returns:** `Promise<User|null>` - User object or null if not found

**Throws:** `Error` - When ID is invalid

**Example:**
```javascript
const user = await userService.getUserById(1);
if (user) {
  console.log(user.name); // 'John'
}
```

##### `createUser(userData)`

Creates a new user with the provided data.

**Parameters:**
- `userData` (Object): User data object
  - `name` (string): User's name
  - `email` (string): User's email address
  - `age` (number): User's age

**Returns:** `Promise<User>` - Created user object

**Throws:** `Error` - When user data is invalid or email already exists

**Example:**
```javascript
const newUser = await userService.createUser({
  name: 'Jane Doe',
  email: 'jane@example.com',
  age: 25
});
console.log(newUser.id); // 1
```

##### `updateUser(id, updateData)`

Updates an existing user with new data.

**Parameters:**
- `id` (string|number): User ID to update
- `updateData` (Object): Data to update (partial user object)

**Returns:** `Promise<User|null>` - Updated user or null if not found

**Throws:** `Error` - When ID is invalid

**Example:**
```javascript
const updatedUser = await userService.updateUser(1, {
  name: 'John Smith',
  age: 31
});
```

##### `deleteUser(id)`

Deletes a user by their ID.

**Parameters:**
- `id` (string|number): User ID to delete

**Returns:** `Promise<boolean>` - True if user was deleted, false if not found

**Throws:** `Error` - When ID is invalid

**Example:**
```javascript
const deleted = await userService.deleteUser(1);
if (deleted) {
  console.log('User deleted successfully');
}
```

##### `searchUsers(criteria)`

Searches users based on provided criteria.

**Parameters:**
- `criteria` (Object): Search criteria
  - `name` (string, optional): Name to search for
  - `email` (string, optional): Email to search for
  - `minAge` (number, optional): Minimum age filter
  - `maxAge` (number, optional): Maximum age filter

**Returns:** `Promise<Array<User>>` - Array of matching users

**Example:**
```javascript
const users = await userService.searchUsers({
  minAge: 18,
  maxAge: 65
});
```

---

### ProductService

**File:** `src/services/ProductService.js`

A service class for managing product inventory and catalog operations.

#### Constructor

```javascript
new ProductService()
```

Creates a new ProductService instance with sample products.

#### Methods

##### `getProducts(options)`

Retrieves products with optional filtering.

**Parameters:**
- `options` (Object, optional): Filter options
  - `category` (string, optional): Filter by category
  - `limit` (number, optional): Limit number of results
  - `minPrice` (number, optional): Minimum price filter
  - `maxPrice` (number, optional): Maximum price filter
  - `inStock` (boolean, optional): Only return products in stock

**Returns:** `Promise<Array<Product>>` - Array of products

**Example:**
```javascript
// Get all electronics
const electronics = await productService.getProducts({ category: 'Electronics' });

// Get products under $100
const affordable = await productService.getProducts({ maxPrice: 100 });

// Get only in-stock products, limited to 10
const available = await productService.getProducts({ inStock: true, limit: 10 });
```

##### `getProductById(id)`

Retrieves a specific product by ID.

**Parameters:**
- `id` (string|number): Product ID

**Returns:** `Promise<Product|null>` - Product object or null if not found

**Throws:** `Error` - When ID is invalid

**Example:**
```javascript
const product = await productService.getProductById(1);
if (product) {
  console.log(product.name); // 'Laptop Pro'
}
```

##### `createProduct(productData)`

Creates a new product.

**Parameters:**
- `productData` (Object): Product data
  - `name` (string): Product name
  - `description` (string): Product description
  - `price` (number): Product price
  - `category` (string): Product category
  - `stock` (number): Initial stock quantity
  - `sku` (string): Product SKU

**Returns:** `Promise<Product>` - Created product object

**Throws:** `Error` - When product data is invalid

**Example:**
```javascript
const newProduct = await productService.createProduct({
  name: 'Smartphone',
  description: 'Latest model smartphone',
  price: 799.99,
  category: 'Electronics',
  stock: 30,
  sku: 'PHONE-SMART-001'
});
```

##### `updateStock(id, newStock)`

Updates product stock quantity.

**Parameters:**
- `id` (string|number): Product ID
- `newStock` (number): New stock quantity

**Returns:** `Promise<Product|null>` - Updated product or null if not found

**Throws:** `Error` - When ID or stock is invalid

**Example:**
```javascript
const updatedProduct = await productService.updateStock(1, 75);
console.log(updatedProduct.stock); // 75
```

##### `getProductsByCategory(category)`

Gets all products in a specific category.

**Parameters:**
- `category` (string): Product category

**Returns:** `Promise<Array<Product>>` - Array of products in the category

**Example:**
```javascript
const electronics = await productService.getProductsByCategory('Electronics');
console.log(electronics.length); // Number of electronics products
```

##### `getLowStockProducts(threshold)`

Gets products with stock below the specified threshold.

**Parameters:**
- `threshold` (number, optional): Stock threshold (default: 10)

**Returns:** `Promise<Array<Product>>` - Array of products with low stock

**Example:**
```javascript
const lowStock = await productService.getLowStockProducts(5);
console.log(`Found ${lowStock.length} products with low stock`);
```

---

### AuthMiddleware

**File:** `src/middleware/AuthMiddleware.js`

Authentication and authorization middleware for Express.js applications.

#### Static Methods

##### `authenticate(req, res, next)`

Authenticates requests using Bearer token authentication.

**Parameters:**
- `req` (Object): Express request object
- `res` (Object): Express response object
- `next` (Function): Express next function

**Returns:** `void`

**Example:**
```javascript
// Use as middleware
app.use(AuthMiddleware.authenticate);

// Or for specific routes
app.get('/protected', AuthMiddleware.authenticate, (req, res) => {
  res.json({ message: 'Protected resource' });
});
```

##### `requireAdmin(req, res, next)`

Requires admin role for access.

**Parameters:**
- `req` (Object): Express request object
- `res` (Object): Express response object
- `next` (Function): Express next function

**Returns:** `void`

**Example:**
```javascript
app.delete('/api/users/:id', 
  AuthMiddleware.authenticate,
  AuthMiddleware.requireAdmin,
  (req, res) => {
    // Only admins can delete users
  }
);
```

##### `optionalAuth(req, res, next)`

Optional authentication middleware.

**Parameters:**
- `req` (Object): Express request object
- `res` (Object): Express response object
- `next` (Function): Express next function

**Returns:** `void`

**Example:**
```javascript
app.get('/api/public-data', 
  AuthMiddleware.optionalAuth,
  (req, res) => {
    // Works for both authenticated and anonymous users
    const isAuthenticated = !!req.user;
  }
);
```

##### `rateLimit(maxRequests, windowMs)`

Rate limiting middleware.

**Parameters:**
- `maxRequests` (number): Maximum requests per window (default: 100)
- `windowMs` (number): Time window in milliseconds (default: 15 minutes)

**Returns:** `Function` - Middleware function

**Example:**
```javascript
app.use('/api/', AuthMiddleware.rateLimit(100, 15 * 60 * 1000)); // 100 requests per 15 minutes
```

##### `cors(options)`

CORS middleware.

**Parameters:**
- `options` (Object): CORS options
  - `origin` (string|Array): Allowed origins
  - `methods` (Array): Allowed HTTP methods
  - `allowedHeaders` (Array): Allowed headers
  - `credentials` (boolean): Allow credentials

**Returns:** `Function` - Middleware function

**Example:**
```javascript
app.use(AuthMiddleware.cors({
  origin: ['https://example.com', 'https://app.example.com'],
  credentials: true
}));
```

---

### Logger

**File:** `src/utils/Logger.js`

A comprehensive logging utility with multiple levels and context support.

#### Constructor

```javascript
new Logger(level)
```

**Parameters:**
- `level` (string, optional): Log level ('error', 'warn', 'info', 'debug', default: 'info')

#### Methods

##### `error(message, ...args)`

Logs error messages.

**Parameters:**
- `message` (string): Error message
- `...args` (any): Additional arguments

**Example:**
```javascript
logger.error('Database connection failed');
logger.error('User not found:', { userId: 123 });
```

##### `warn(message, ...args)`

Logs warning messages.

**Parameters:**
- `message` (string): Warning message
- `...args` (any): Additional arguments

**Example:**
```javascript
logger.warn('Deprecated API used');
logger.warn('Low disk space:', { freeSpace: '1GB' });
```

##### `info(message, ...args)`

Logs info messages.

**Parameters:**
- `message` (string): Info message
- `...args` (any): Additional arguments

**Example:**
```javascript
logger.info('Server started on port 3000');
logger.info('User created:', { userId: 123, name: 'John' });
```

##### `debug(message, ...args)`

Logs debug messages.

**Parameters:**
- `message` (string): Debug message
- `...args` (any): Additional arguments

**Example:**
```javascript
logger.debug('Processing request');
logger.debug('Request headers:', headers);
```

##### `setLevel(level)`

Sets the logging level.

**Parameters:**
- `level` (string): Log level ('error', 'warn', 'info', 'debug')

**Example:**
```javascript
logger.setLevel('debug'); // Enable all log levels
logger.setLevel('error'); // Only show errors
```

##### `child(context)`

Creates a child logger with context.

**Parameters:**
- `context` (Object): Context object to include in logs

**Returns:** `Logger` - New logger instance with context

**Example:**
```javascript
const userLogger = logger.child({ userId: 123 });
userLogger.info('User action performed'); // [INFO] ... - User action performed { userId: 123 }
```

---

### ValidationUtils

**File:** `src/utils/ValidationUtils.js`

Static utility class for data validation.

#### Static Methods

##### `isValidEmail(email)`

Validates email format.

**Parameters:**
- `email` (string): Email address to validate

**Returns:** `boolean` - True if email is valid

**Example:**
```javascript
ValidationUtils.isValidEmail('user@example.com'); // true
ValidationUtils.isValidEmail('invalid-email'); // false
```

##### `isValidAge(age)`

Validates age range.

**Parameters:**
- `age` (number): Age to validate

**Returns:** `boolean` - True if age is valid (1-120)

**Example:**
```javascript
ValidationUtils.isValidAge(25); // true
ValidationUtils.isValidAge(150); // false
```

##### `isValidId(id)`

Validates ID format.

**Parameters:**
- `id` (string|number): ID to validate

**Returns:** `boolean` - True if ID is valid

**Example:**
```javascript
ValidationUtils.isValidId('123'); // true
ValidationUtils.isValidId(456); // true
ValidationUtils.isValidId('abc'); // false
```

##### `isValidPrice(price)`

Validates price format.

**Parameters:**
- `price` (number): Price to validate

**Returns:** `boolean` - True if price is valid (positive number)

**Example:**
```javascript
ValidationUtils.isValidPrice(29.99); // true
ValidationUtils.isValidPrice(-10); // false
```

##### `isValidStock(stock)`

Validates stock quantity.

**Parameters:**
- `stock` (number): Stock quantity to validate

**Returns:** `boolean` - True if stock is valid (non-negative integer)

**Example:**
```javascript
ValidationUtils.isValidStock(50); // true
ValidationUtils.isValidStock(-5); // false
```

##### `validateRequiredFields(obj, requiredFields)`

Validates required fields in an object.

**Parameters:**
- `obj` (Object): Object to validate
- `requiredFields` (Array<string>): Array of required field names

**Returns:** `Object` - Validation result with isValid and missingFields

**Example:**
```javascript
const result = ValidationUtils.validateRequiredFields(
  { name: 'John', age: 25 },
  ['name', 'email', 'age']
);
console.log(result.isValid); // false
console.log(result.missingFields); // ['email']
```

##### `sanitizeString(str, maxLength)`

Sanitizes string input.

**Parameters:**
- `str` (string): String to sanitize
- `maxLength` (number, optional): Maximum length (default: 255)

**Returns:** `string` - Sanitized string

**Example:**
```javascript
ValidationUtils.sanitizeString('  Hello World  '); // 'Hello World'
ValidationUtils.sanitizeString('<script>alert("xss")</script>'); // 'scriptalert("xss")/script'
```

##### `isValidPhoneNumber(phone)`

Validates phone number format.

**Parameters:**
- `phone` (string): Phone number to validate

**Returns:** `boolean` - True if phone number is valid

**Example:**
```javascript
ValidationUtils.isValidPhoneNumber('+1-555-123-4567'); // true
ValidationUtils.isValidPhoneNumber('555-123-4567'); // true
ValidationUtils.isValidPhoneNumber('invalid'); // false
```

##### `isValidUrl(url)`

Validates URL format.

**Parameters:**
- `url` (string): URL to validate

**Returns:** `boolean` - True if URL is valid

**Example:**
```javascript
ValidationUtils.isValidUrl('https://example.com'); // true
ValidationUtils.isValidUrl('not-a-url'); // false
```

---

## React Components

### Button Component

**File:** `src/components/Button.tsx`

A flexible and accessible button component with multiple variants and sizes.

#### Props Interface

```typescript
interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size'> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
}
```

#### Usage Examples

**Basic Button:**
```tsx
<Button onClick={() => console.log('clicked')}>
  Click me
</Button>
```

**Button with Variant and Size:**
```tsx
<Button variant="primary" size="large">
  Primary Button
</Button>
```

**Button with Icons and Loading State:**
```tsx
<Button 
  variant="success" 
  loading={isSubmitting}
  leftIcon={<SaveIcon />}
>
  Save Changes
</Button>
```

**Full Width Danger Button:**
```tsx
<Button 
  variant="danger" 
  fullWidth
  onClick={handleDelete}
>
  Delete Account
</Button>
```

#### Available Variants

- `primary`: Blue background with white text
- `secondary`: Gray background with dark text
- `danger`: Red background with white text
- `success`: Green background with white text
- `warning`: Yellow background with white text
- `ghost`: Transparent background with gray text

#### Available Sizes

- `small`: Compact padding and small text
- `medium`: Standard padding and text size
- `large`: Large padding and text size

---

### Modal Component

**File:** `src/components/Modal.tsx`

An accessible modal dialog component with keyboard navigation and focus management.

#### Props Interface

```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: 'small' | 'medium' | 'large' | 'full';
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  className?: string;
  overlayClassName?: string;
  contentClassName?: string;
  scrollable?: boolean;
  footer?: ReactNode;
}
```

#### Usage Examples

**Basic Modal:**
```tsx
<Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
  <p>Modal content goes here</p>
</Modal>
```

**Modal with Title and Custom Size:**
```tsx
<Modal 
  isOpen={isOpen} 
  onClose={handleClose}
  title="Confirm Action"
  size="medium"
>
  <p>Are you sure you want to proceed?</p>
</Modal>
```

**Modal with Footer and Custom Styling:**
```tsx
<Modal 
  isOpen={isOpen} 
  onClose={handleClose}
  title="Settings"
  size="large"
  footer={
    <div className="flex justify-end space-x-2">
      <Button variant="secondary" onClick={handleClose}>Cancel</Button>
      <Button variant="primary" onClick={handleSave}>Save</Button>
    </div>
  }
>
  <form>
    {/* Form content */}
  </form>
</Modal>
```

**Full Screen Modal:**
```tsx
<Modal 
  isOpen={isOpen} 
  onClose={handleClose}
  size="full"
  closeOnOverlayClick={false}
>
  <div className="h-full">
    {/* Full screen content */}
  </div>
</Modal>
```

#### Available Sizes

- `small`: Maximum width of 24rem (384px)
- `medium`: Maximum width of 28rem (448px)
- `large`: Maximum width of 32rem (512px)
- `full`: Full screen modal

#### Accessibility Features

- Keyboard navigation (Escape to close)
- Focus management (traps focus within modal)
- ARIA attributes for screen readers
- Click outside to close (configurable)
- Body scroll lock when open

---

## Python APIs

### DataProcessor

**File:** `src/api/data_processor.py`

A comprehensive data processing utility for handling JSON, CSV, and custom data structures.

#### Classes

##### `ProcessingResult`

A dataclass representing the result of a data processing operation.

**Attributes:**
- `success` (bool): Whether the operation was successful
- `data` (Any): The processed data
- `errors` (List[str]): List of error messages
- `metadata` (Dict[str, Any]): Additional metadata about the operation
- `processing_time` (float): Time taken to process in seconds

##### `DataProcessor`

Main class for data processing operations.

#### Constructor

```python
DataProcessor(config=None)
```

**Parameters:**
- `config` (Optional[Dict[str, Any]]): Configuration dictionary
  - `cache_size` (int): Maximum cache size (default: 100)
  - `timeout` (int): Processing timeout in seconds (default: 30)
  - `parallel_workers` (int): Number of parallel workers (default: 4)

**Example:**
```python
processor = DataProcessor({
    'cache_size': 200,
    'timeout': 60,
    'parallel_workers': 8
})
```

#### Methods

##### `process_json_data(data, transformations=None, validate=True)`

Process JSON data with optional transformations.

**Parameters:**
- `data` (Union[str, Dict, List]): JSON data as string, dict, or list
- `transformations` (Optional[List[Callable]]): List of transformation functions
- `validate` (bool): Whether to validate the JSON structure

**Returns:** `ProcessingResult` - Result object containing processed data and metadata

**Raises:**
- `ValueError`: If JSON data is invalid
- `TypeError`: If transformations are not callable

**Example:**
```python
# Basic usage
processor = DataProcessor()
data = '{"users": [{"name": "John", "age": 30}]}'
result = processor.process_json_data(data)
print(result.success)  # True
print(result.data)  # {'users': [{'name': 'John', 'age': 30}]}

# With transformations
def add_id(record):
    record['id'] = hash(record['name'])
    return record

result = processor.process_json_data(data, transformations=[add_id])
```

##### `process_csv_data(file_path, delimiter=',', encoding='utf-8', skip_header=False, column_mapping=None)`

Process CSV data from file.

**Parameters:**
- `file_path` (Union[str, Path]): Path to CSV file
- `delimiter` (str): CSV delimiter character (default: ',')
- `encoding` (str): File encoding (default: 'utf-8')
- `skip_header` (bool): Whether to skip the first row (default: False)
- `column_mapping` (Optional[Dict[str, str]]): Mapping of old column names to new ones

**Returns:** `ProcessingResult` - Result object containing processed data and metadata

**Raises:**
- `FileNotFoundError`: If CSV file doesn't exist
- `UnicodeDecodeError`: If file encoding is incorrect

**Example:**
```python
# Basic usage
result = processor.process_csv_data('data.csv')
if result.success:
    print(f"Processed {len(result.data)} rows")

# With column mapping
mapping = {'old_name': 'new_name', 'old_age': 'new_age'}
result = processor.process_csv_data('data.csv', column_mapping=mapping)
```

##### `aggregate_data(data, group_by, aggregations)`

Aggregate data by grouping and applying aggregation functions.

**Parameters:**
- `data` (List[Dict[str, Any]]): List of dictionaries to aggregate
- `group_by` (str): Column name to group by
- `aggregations` (Dict[str, str]): Dictionary mapping column names to aggregation functions
  - Supported functions: 'sum', 'count', 'mean', 'min', 'max', 'first', 'last'

**Returns:** `ProcessingResult` - Result object containing aggregated data and metadata

**Raises:**
- `ValueError`: If group_by column doesn't exist
- `KeyError`: If aggregation column doesn't exist

**Example:**
```python
data = [
    {'category': 'A', 'value': 10, 'count': 1},
    {'category': 'A', 'value': 20, 'count': 2},
    {'category': 'B', 'value': 30, 'count': 1}
]

result = processor.aggregate_data(
    data, 
    group_by='category',
    aggregations={'value': 'sum', 'count': 'sum'}
)
print(result.data)  # [{'category': 'A', 'value': 30, 'count': 3}, ...]
```

---

## Express.js Routes

**File:** `src/index.js`

RESTful API endpoints for user and product management.

### Health Check

**GET** `/health`

Returns server status information.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 123.456
}
```

### User Endpoints

#### Get All Users

**GET** `/api/users`

Retrieves all users.

**Headers:**
- `Authorization: Bearer <token>` (required)

**Response:**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Create User

**POST** `/api/users`

Creates a new user.

**Headers:**
- `Authorization: Bearer <token>` (required)
- `Content-Type: application/json`

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "age": 25
}
```

**Response (201):**
```json
{
  "id": 2,
  "name": "Jane Doe",
  "email": "jane@example.com",
  "age": 25,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Get User by ID

**GET** `/api/users/:id`

Retrieves a specific user.

**Headers:**
- `Authorization: Bearer <token>` (required)

**Parameters:**
- `id` (string): User ID

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Product Endpoints

#### Get Products

**GET** `/api/products`

Retrieves products with optional filtering.

**Headers:**
- `Authorization: Bearer <token>` (required)

**Query Parameters:**
- `category` (string, optional): Filter by category
- `limit` (number, optional): Limit number of results

**Response:**
```json
[
  {
    "id": 1,
    "name": "Laptop Pro",
    "description": "High-performance laptop for professionals",
    "price": 1299.99,
    "category": "Electronics",
    "stock": 50,
    "sku": "LAPTOP-PRO-001",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

---

## Usage Examples

### Complete Application Setup

1. **Install Dependencies:**
```bash
npm install
```

2. **Start the Server:**
```bash
npm start
```

3. **Test the API:**
```bash
# Health check
curl http://localhost:3000/health

# Get users (requires authentication)
curl -H "Authorization: Bearer valid-token" http://localhost:3000/api/users

# Create user
curl -X POST -H "Authorization: Bearer valid-token" \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","age":30}' \
  http://localhost:3000/api/users
```

### React Component Usage

```tsx
import React, { useState } from 'react';
import { Button } from './components/Button';
import { Modal } from './components/Modal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    setIsModalOpen(false);
  };

  return (
    <div>
      <Button 
        variant="primary" 
        onClick={() => setIsModalOpen(true)}
      >
        Open Modal
      </Button>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Save Changes"
        footer={
          <div className="flex justify-end space-x-2">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              loading={isLoading}
              onClick={handleSave}
            >
              Save
            </Button>
          </div>
        }
      >
        <p>Are you sure you want to save these changes?</p>
      </Modal>
    </div>
  );
}
```

### Python Data Processing

```python
from src.api.data_processor import DataProcessor, ProcessingResult

# Initialize processor
processor = DataProcessor({
    'cache_size': 200,
    'timeout': 60
})

# Process JSON data
json_data = '''
{
  "users": [
    {"name": "John", "age": 30, "department": "Engineering"},
    {"name": "Jane", "age": 25, "department": "Marketing"},
    {"name": "Bob", "age": 35, "department": "Engineering"}
  ]
}
'''

result = processor.process_json_data(json_data)
if result.success:
    print(f"Processed {len(result.data['users'])} users")

# Aggregate data
if result.success:
    agg_result = processor.aggregate_data(
        result.data['users'],
        group_by='department',
        aggregations={'age': 'mean', 'name': 'count'}
    )
    
    if agg_result.success:
        for dept in agg_result.data:
            print(f"{dept['department']}: {dept['age']:.1f} avg age, {dept['name']} employees")
```

---

## Error Handling

### Common Error Responses

All API endpoints return consistent error responses:

```json
{
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

### Common Error Codes

- `MISSING_AUTH_HEADER`: Authorization header is missing
- `INVALID_AUTH_FORMAT`: Authorization header format is invalid
- `INVALID_TOKEN`: Authentication token is invalid
- `AUTH_REQUIRED`: Authentication is required
- `ADMIN_REQUIRED`: Admin access is required
- `RATE_LIMIT_EXCEEDED`: Rate limit exceeded
- `INTERNAL_SERVER_ERROR`: Internal server error

### Validation Errors

Validation errors include specific field information:

```json
{
  "error": "Validation failed",
  "details": {
    "email": "Invalid email format",
    "age": "Age must be between 1 and 120"
  }
}
```

---

## Best Practices

### Authentication

- Always include the `Authorization: Bearer <token>` header
- Use `valid-token` for regular users
- Use `admin-token` for admin access

### Error Handling

- Check the `success` field in ProcessingResult objects
- Handle errors gracefully in your application
- Log errors for debugging purposes

### Performance

- Use appropriate limits when fetching large datasets
- Implement caching for frequently accessed data
- Monitor processing times for optimization

### Security

- Validate all input data
- Sanitize user inputs
- Use HTTPS in production
- Implement proper rate limiting

---

This documentation covers all public APIs, functions, and components in the codebase. For additional examples and advanced usage patterns, refer to the individual source files and their inline documentation.