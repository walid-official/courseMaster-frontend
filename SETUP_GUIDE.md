# 🚀 CourseMaster Backend - Milestone 1 Setup Guide

## Step-by-Step Setup Instructions

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required dependencies including:
- **Express.js** - Web framework
- **TypeScript** - Type-safe JavaScript
- **MongoDB (Mongoose)** - Database ODM
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **Zod** - Schema validation
- **Security packages** - Helmet, CORS, Rate limiting

### Step 2: Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` file with your configuration:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/coursemaster
# For MongoDB Atlas (cloud):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/coursemaster

# JWT Configuration
# ⚠️ IMPORTANT: Change this to a strong random string in production!
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# Bcrypt Configuration
BCRYPT_SALT_ROUNDS=10

# CORS Configuration
# For development, use '*'
# For production, specify your frontend URL(s) separated by commas
CORS_ORIGIN=*
```

### Step 3: Setup MongoDB

**Option A: Local MongoDB**
1. Install MongoDB locally
2. Start MongoDB service
3. Use: `mongodb://localhost:27017/coursemaster`

**Option B: MongoDB Atlas (Cloud)**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### Step 4: Run the Server

**Development Mode (with hot reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm run build
npm start
```

### Step 5: Verify Setup

1. Check health endpoint:
   ```bash
   curl http://localhost:5000/health
   ```

   Expected response:
   ```json
   {
     "success": true,
     "message": "Server is running",
     "data": {
       "status": "OK",
       "timestamp": "2024-01-01T00:00:00.000Z",
       "environment": "development"
     }
   }
   ```

2. Check MongoDB connection in console logs:
   ```
   ✅ MongoDB Connected: localhost:27017
   🚀 Server running on port 5000 in development mode
   ```

## 📁 Project Structure Explained

```
src/
├── config/
│   ├── database.ts    # MongoDB connection & configuration
│   └── env.ts         # Environment variables loader
│
├── middlewares/
│   ├── auth.ts        # JWT authentication & role-based authorization
│   ├── errorHandler.ts # Global error handling
│   ├── validation.ts   # Zod validation middleware
│   └── index.ts       # Middleware exports
│
├── modules/           # Feature modules (to be implemented)
│   ├── auth/
│   ├── user/
│   ├── course/
│   ├── enrollment/
│   ├── batch/
│   ├── assignment/
│   └── quiz/
│
├── utils/
│   ├── jwt.ts         # JWT token signing & verification
│   ├── password.ts    # Password hashing & validation
│   └── response.ts    # Standardized API responses
│
├── app.ts             # Express app configuration
└── server.ts          # Server entry point
```

## 🔧 Core Features Implemented

### 1. **JWT Authentication Helper**

Located in `src/utils/jwt.ts`:

```typescript
import { JwtHelper } from './utils/jwt';

// Sign a token
const token = JwtHelper.sign({
  userId: '123',
  email: 'user@example.com',
  role: 'Student' // or 'Admin'
});

// Verify a token
try {
  const payload = JwtHelper.verify(token);
  console.log(payload); // { userId, email, role }
} catch (error) {
  console.error('Invalid token');
}
```

### 2. **Password Hashing Helper**

Located in `src/utils/password.ts`:

```typescript
import { PasswordHelper } from './utils/password';

// Hash a password
const hashedPassword = await PasswordHelper.hash('myPassword123');

// Compare password
const isValid = await PasswordHelper.compare('myPassword123', hashedPassword);

// Validate password strength
const validation = PasswordHelper.validate('password');
if (!validation.valid) {
  console.log(validation.message);
}
```

### 3. **Response Handler**

Located in `src/utils/response.ts`:

```typescript
import { ResponseHandler } from './utils/response';

// Success response
ResponseHandler.success(res, 'User created', userData, 200);

// Error responses
ResponseHandler.badRequest(res, 'Invalid input');
ResponseHandler.unauthorized(res, 'Not authenticated');
ResponseHandler.forbidden(res, 'Access denied');
ResponseHandler.notFound(res, 'User not found');
```

### 4. **Validation Middleware (Zod)**

Located in `src/middlewares/validation.ts`:

```typescript
import { z } from 'zod';
import { validateBody } from './middlewares/validation';

const createUserSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
});

// Use in route
router.post('/users', validateBody(createUserSchema), createUser);
```

### 5. **Authentication & Authorization Middleware**

Located in `src/middlewares/auth.ts`:

```typescript
import { authenticate, requireAdmin, requireStudent, authorize } from './middlewares/auth';

// Protect route - requires authentication
router.get('/profile', authenticate, getProfile);

// Admin only
router.post('/admin/users', authenticate, requireAdmin, createUser);

// Student only
router.get('/my-courses', authenticate, requireStudent, getMyCourses);

// Multiple roles
router.get('/dashboard', authenticate, authorize('Admin', 'Student'), getDashboard);
```

### 6. **Global Error Handler**

Located in `src/middlewares/errorHandler.ts`:

Automatically handles:
- Mongoose validation errors
- Duplicate key errors
- Invalid ObjectId errors
- JWT errors
- Custom application errors

```typescript
import { CustomError, asyncHandler } from './middlewares/errorHandler';

// Throw custom error
throw new CustomError('User not found', 404);

// Use async handler for async routes
router.get('/users/:id', asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    throw new CustomError('User not found', 404);
  }
  ResponseHandler.success(res, 'User found', user);
}));
```

## 🛡️ Security Features

1. **Helmet** - Sets various HTTP headers for security
2. **CORS** - Configurable cross-origin resource sharing
3. **Rate Limiting** - Prevents abuse (100 requests per 15 minutes per IP)
4. **JWT** - Secure token-based authentication
5. **Bcrypt** - Secure password hashing
6. **Input Validation** - Zod schema validation

## 📝 Next Steps

After completing Milestone 1, you're ready for:

**Milestone 2**: Module Implementation
- Auth module (register, login, logout)
- User module (CRUD operations)
- Course module
- Enrollment module
- And more...

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- Verify network connectivity

### Port Already in Use
- Change `PORT` in `.env`
- Or kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # Linux/Mac
  lsof -ti:5000 | xargs kill
  ```

### TypeScript Compilation Errors
- Run `npm install` to ensure all dependencies are installed
- Check `tsconfig.json` configuration
- Ensure Node.js version is 16+ or 18+

## ✅ Verification Checklist

- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file created and configured
- [ ] MongoDB running and accessible
- [ ] Server starts without errors
- [ ] Health endpoint returns success
- [ ] MongoDB connection successful
- [ ] No TypeScript compilation errors

---

**🎉 Congratulations! Milestone 1 is complete!**

Your backend core is now ready for module development.

