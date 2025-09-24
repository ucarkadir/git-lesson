# Quick Start Guide

Get up and running with the comprehensive API documentation project in minutes.

## 🚀 Installation

### Prerequisites

- Node.js 16 or higher
- Python 3.8 or higher
- Git

### Step 1: Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd comprehensive-api-docs

# Install Node.js dependencies
npm install

# Install Python dependencies (optional, for Python APIs)
pip install -r requirements.txt
```

### Step 2: Start the Server

```bash
# Start the Node.js server
npm start

# Server will be available at http://localhost:3000
```

## 🧪 Test the APIs

### Health Check

```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 123.456
}
```

### Create a User

```bash
curl -X POST \
  -H "Authorization: Bearer valid-token" \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","age":30}' \
  http://localhost:3000/api/users
```

### Get All Users

```bash
curl -H "Authorization: Bearer valid-token" \
  http://localhost:3000/api/users
```

### Get Products

```bash
curl -H "Authorization: Bearer valid-token" \
  http://localhost:3000/api/products
```

## 🎨 React Components

### Basic Button Usage

```tsx
import { Button } from './src/components/Button';

function App() {
  return (
    <Button 
      variant="primary" 
      size="large"
      onClick={() => console.log('clicked')}
    >
      Click Me
    </Button>
  );
}
```

### Modal Usage

```tsx
import { Modal } from './src/components/Modal';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={() => setIsOpen(false)}
      title="Example Modal"
    >
      <p>Modal content goes here</p>
    </Modal>
  );
}
```

## 🐍 Python Data Processing

### Basic Usage

```python
from src.api.data_processor import DataProcessor

# Initialize processor
processor = DataProcessor()

# Process JSON data
json_data = '{"users": [{"name": "John", "age": 30}]}'
result = processor.process_json_data(json_data)

if result.success:
    print(f"Processed data: {result.data}")
    print(f"Processing time: {result.processing_time}s")
```

### CSV Processing

```python
# Process CSV file
result = processor.process_csv_data('data.csv')

if result.success:
    print(f"Processed {len(result.data)} rows")
    for row in result.data:
        print(row)
```

### Data Aggregation

```python
# Sample data
data = [
    {'category': 'A', 'value': 10},
    {'category': 'A', 'value': 20},
    {'category': 'B', 'value': 30}
]

# Aggregate by category
result = processor.aggregate_data(
    data,
    group_by='category',
    aggregations={'value': 'sum'}
)

if result.success:
    for group in result.data:
        print(f"{group['category']}: {group['value']}")
```

## 🔧 JavaScript Services

### User Service

```javascript
const { UserService } = require('./src/services/UserService');

const userService = new UserService();

// Create user
const user = await userService.createUser({
  name: 'Jane Doe',
  email: 'jane@example.com',
  age: 25
});

// Get all users
const users = await userService.getAllUsers();

// Search users
const results = await userService.searchUsers({
  minAge: 18,
  maxAge: 65
});
```

### Product Service

```javascript
const { ProductService } = require('./src/services/ProductService');

const productService = new ProductService();

// Get products with filters
const products = await productService.getProducts({
  category: 'Electronics',
  limit: 10,
  inStock: true
});

// Create product
const product = await productService.createProduct({
  name: 'Smartphone',
  description: 'Latest model',
  price: 799.99,
  category: 'Electronics',
  stock: 50,
  sku: 'PHONE-001'
});
```

### Logger Usage

```javascript
const { Logger } = require('./src/utils/Logger');

const logger = new Logger('info');

// Different log levels
logger.error('Something went wrong');
logger.warn('This is a warning');
logger.info('Information message');
logger.debug('Debug information');

// Child logger with context
const userLogger = logger.child({ userId: 123 });
userLogger.info('User action performed');
```

### Validation Utils

```javascript
const { ValidationUtils } = require('./src/utils/ValidationUtils');

// Validate email
const isValidEmail = ValidationUtils.isValidEmail('user@example.com');

// Validate age
const isValidAge = ValidationUtils.isValidAge(25);

// Validate required fields
const result = ValidationUtils.validateRequiredFields(
  { name: 'John', age: 30 },
  ['name', 'email', 'age']
);

console.log(result.isValid); // false
console.log(result.missingFields); // ['email']
```

## 🔐 Authentication

### Available Tokens

- **Regular user**: `valid-token`
- **Admin user**: `admin-token`

### Using Authentication

```bash
# All API requests require authentication
curl -H "Authorization: Bearer valid-token" \
  http://localhost:3000/api/users

# Admin-only endpoints
curl -H "Authorization: Bearer admin-token" \
  http://localhost:3000/api/admin/users
```

## 🧪 Testing Examples

### Test User Creation

```bash
# Create multiple users
curl -X POST \
  -H "Authorization: Bearer valid-token" \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","age":28}' \
  http://localhost:3000/api/users

curl -X POST \
  -H "Authorization: Bearer valid-token" \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob","email":"bob@example.com","age":35}' \
  http://localhost:3000/api/users
```

### Test Product Operations

```bash
# Get products by category
curl -H "Authorization: Bearer valid-token" \
  "http://localhost:3000/api/products?category=Electronics"

# Get products with limit
curl -H "Authorization: Bearer valid-token" \
  "http://localhost:3000/api/products?limit=5"
```

## 🎯 Next Steps

1. **Explore the full documentation**: See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
2. **Try the React components**: Check [COMPONENT_EXAMPLES.md](./COMPONENT_EXAMPLES.md)
3. **Advanced API usage**: See [API_EXAMPLES.md](./API_EXAMPLES.md)
4. **Customize for your needs**: Modify the services and components

## 🆘 Troubleshooting

### Common Issues

**Server won't start:**
```bash
# Check if port 3000 is available
lsof -i :3000

# Try a different port
PORT=3001 npm start
```

**Authentication errors:**
- Make sure to include the `Authorization: Bearer <token>` header
- Use `valid-token` or `admin-token` as the token value

**Python import errors:**
```bash
# Make sure you're in the project directory
cd /path/to/project

# Install dependencies
pip install -r requirements.txt
```

**React component errors:**
- Make sure you have TypeScript support enabled
- Install required dependencies: `npm install @types/react @types/react-dom`

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://reactjs.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Python Documentation](https://docs.python.org/)

---

Ready to dive deeper? Check out the [complete API documentation](./API_DOCUMENTATION.md)!