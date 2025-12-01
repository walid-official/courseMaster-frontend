# 🚀 CourseMaster Backend - Quick Reference

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Setup environment
cp .env.example .env
# Edit .env with your configuration

# 3. Start development server
npm run dev
```

## 📦 Key Dependencies

| Package | Purpose |
|---------|---------|
| `express` | Web framework |
| `mongoose` | MongoDB ODM |
| `jsonwebtoken` | JWT authentication |
| `bcrypt` | Password hashing |
| `zod` | Schema validation |
| `helmet` | Security headers |
| `cors` | CORS middleware |
| `express-rate-limit` | Rate limiting |

## 🔑 Environment Variables

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/coursemaster
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=10
CORS_ORIGIN=*
```

## 📁 File Structure

```
src/
├── config/          # Configuration files
├── middlewares/     # Express middlewares
├── modules/         # Feature modules
├── utils/           # Utility functions
├── app.ts           # Express app
└── server.ts        # Server entry
```

## 🛠️ Common Code Patterns

### Using JWT Helper

```typescript
import { JwtHelper } from '../utils/jwt';

// Sign
const token = JwtHelper.sign({ userId, email, role });

// Verify
const payload = JwtHelper.verify(token);
```

### Using Password Helper

```typescript
import { PasswordHelper } from '../utils/password';

// Hash
const hash = await PasswordHelper.hash(password);

// Compare
const isValid = await PasswordHelper.compare(plain, hash);

// Validate
const { valid, message } = PasswordHelper.validate(password);
```

### Using Response Handler

```typescript
import { ResponseHandler } from '../utils/response';

// Success
ResponseHandler.success(res, 'Success', data);
ResponseHandler.created(res, 'Created', data);

// Errors
ResponseHandler.badRequest(res, 'Bad request');
ResponseHandler.unauthorized(res, 'Unauthorized');
ResponseHandler.forbidden(res, 'Forbidden');
ResponseHandler.notFound(res, 'Not found');
```

### Using Validation Middleware

```typescript
import { z } from 'zod';
import { validateBody } from '../middlewares/validation';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

router.post('/route', validateBody(schema), handler);
```

### Using Auth Middleware

```typescript
import { authenticate, requireAdmin, requireStudent } from '../middlewares/auth';

// Authenticate only
router.get('/profile', authenticate, handler);

// Admin only
router.post('/admin', authenticate, requireAdmin, handler);

// Student only
router.get('/courses', authenticate, requireStudent, handler);
```

### Using Error Handler

```typescript
import { CustomError, asyncHandler } from '../middlewares/errorHandler';

// Custom error
throw new CustomError('Not found', 404);

// Async handler
router.get('/route', asyncHandler(async (req, res) => {
  // Your async code
}));
```

## 📝 NPM Scripts

```bash
npm run dev      # Development with hot reload
npm run build    # Build TypeScript
npm start        # Production server
npm run lint     # Run ESLint
npm run format   # Format with Prettier
```

## 🔍 Health Check

```bash
curl http://localhost:5000/health
```

## 🎯 Next Milestone

Ready for **Milestone 2**: Module Implementation
- Auth module
- User module
- Course module
- And more...

