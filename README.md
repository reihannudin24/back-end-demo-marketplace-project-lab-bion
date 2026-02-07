# Online Marketplace API

RESTful API Backend untuk aplikasi Online Marketplace dengan Express.js dan MongoDB.

## 🚀 Features

- **Authentication**: JWT-based dengan role-based access control
- **User Management**: CRUD operations dengan admin controls
- **Product Management**: Full CRUD dengan search, filter, dan pagination
- **Order Management**: Order creation dengan stock management
- **Input Validation**: Express-validator untuk validasi input
- **Error Handling**: Global error handler dengan consistent response format

## 📋 Prerequisites

- Node.js v16+
- MongoDB v5+ (local atau cloud - MongoDB Atlas)

## 🛠️ Installation

```bash
# Clone project
cd final-assignment

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env dengan MongoDB URI Anda
```

## ⚙️ Configuration

Edit file `.env`:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/online_marketplace
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

**Untuk MongoDB Atlas (Cloud)**:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/online_marketplace
```

## 🏃 Running the Server

```bash
# Development mode (dengan auto-reload)
npm run dev

# Production mode
npm start
```

## 📚 API Endpoints

### Authentication
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/profile` | Get profile | Protected |
| PUT | `/api/auth/profile` | Update profile | Protected |
| PUT | `/api/auth/password` | Change password | Protected |

### Users (Admin Only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List all users |
| GET | `/api/users/:id` | Get user by ID |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

### Products
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/products` | List products | Public |
| GET | `/api/products/:id` | Get product | Public |
| POST | `/api/products` | Create product | Protected |
| PUT | `/api/products/:id` | Update product | Protected |
| DELETE | `/api/products/:id` | Delete product | Protected |

### Orders
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/orders` | List orders | Protected |
| GET | `/api/orders/:id` | Get order | Protected |
| POST | `/api/orders` | Create order | Protected |
| PUT | `/api/orders/:id` | Update status | Admin |
| DELETE | `/api/orders/:id` | Cancel order | Protected |

## 📝 API Examples

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Product (with token)
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "iPhone 15",
    "description": "Latest Apple smartphone",
    "price": 15000000,
    "stock": 50,
    "category": "electronics"
  }'
```

### Create Order
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "items": [
      { "product": "PRODUCT_ID", "quantity": 2 }
    ],
    "shippingAddress": {
      "street": "Jl. Sudirman No. 1",
      "city": "Jakarta",
      "zipCode": "12345",
      "country": "Indonesia"
    },
    "paymentMethod": "bank_transfer"
  }'
```

## 📁 Project Structure

```
final-assignment/
├── index.js                 # App entry point
├── package.json
├── .env                     # Environment variables
├── src/
│   ├── config/
│   │   └── db.js            # MongoDB connection
│   ├── controllers/         # Business logic
│   ├── middlewares/         # Auth, error, validation
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API routes
│   └── validators/          # Input validation rules
└── uploads/                 # Static files
```

## 🔐 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message"
}
```

## 👤 Author

- Maulana Yusup

## 📄 License

ISC
