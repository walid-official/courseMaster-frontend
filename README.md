# CourseMaster Server

Full-featured EdTech platform backend built with TypeScript, Express.js, and MongoDB.

## 🚀 Milestone 1 - Backend Core Setup

This milestone includes:
- ✅ TypeScript project initialization
- ✅ Modular folder structure
- ✅ Express server setup
- ✅ MongoDB connection
- ✅ Environment configuration
- ✅ Global error handler
- ✅ Response utilities
- ✅ JWT authentication helpers
- ✅ Password hashing utilities
- ✅ Zod validation middleware
- ✅ Role-based authorization middleware

## 📁 Project Structure

```
src/
  config/
    database.ts      # MongoDB connection
    env.ts           # Environment configuration
  modules/           # Feature modules (auth, user, course, etc.)
  middlewares/
    auth.ts          # Authentication & authorization
    errorHandler.ts  # Global error handling
    validation.ts    # Zod validation middleware
  utils/
    jwt.ts           # JWT helper functions
    password.ts      # Password hashing utilities
    response.ts      # API response utilities
  app.ts             # Express app configuration
  server.ts          # Server entry point
```

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:
- `MONGODB_URI`: Your MongoDB connection string
- `JWT_SECRET`: A strong secret key for JWT signing
- `PORT`: Server port (default: 5000)
- Other configuration as needed

### 3. Run Development Server

```bash
npm run dev
```

The server will start on `http://localhost:5000`

### 4. Build for Production

```bash
npm run build
npm start
```

## 📝 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 🔐 Authentication & Authorization

### JWT Helper

```typescript
import { JwtHelper } from './utils/jwt';

// Sign a token
const token = JwtHelper.sign({
  userId: '123',
  email: 'user@example.com',
  role: 'Student'
});

// Verify a token
const payload = JwtHelper.verify(token);
```

### Password Helper

```typescript
import { PasswordHelper } from './utils/password';

// Hash password
const hashedPassword = await PasswordHelper.hash('plainPassword');

// Compare password
const isValid = await PasswordHelper.compare('plainPassword', hashedPassword);

// Validate password strength
const validation = PasswordHelper.validate('password123');
```

### Middleware Usage

```typescript
import { authenticate, requireAdmin, requireStudent } from './middlewares/auth';

// Protect route - requires authentication
router.get('/profile', authenticate, getProfile);

// Admin only route
router.post('/admin', authenticate, requireAdmin, adminAction);

// Student only route
router.get('/courses', authenticate, requireStudent, getCourses);
```

## ✅ Validation with Zod

```typescript
import { z } from 'zod';
import { validateBody } from './middlewares/validation';

const createUserSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(8),
    name: z.string().min(2),
  }),
});

router.post('/users', validateBody(createUserSchema), createUser);
```

## 📡 API Response Format

All responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error information"
}
```

## 🔄 Next Steps

Ready for **Milestone 2**: Module implementation (Auth, User, Course, etc.)

