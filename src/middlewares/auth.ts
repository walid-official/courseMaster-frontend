import { Request, Response, NextFunction } from 'express';
import { JwtHelper, JwtPayload } from '../utils/jwt';
import { ResponseHandler } from '../utils/response';

// Extend Express Request to include user
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

/**
 * Authentication middleware - verifies JWT token
 */
export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      ResponseHandler.unauthorized(res, 'No token provided');
      return;
    }

    // Extract token
    const token = authHeader.substring(7);

    if (!token) {
      ResponseHandler.unauthorized(res, 'No token provided');
      return;
    }

    // Verify token
    const decoded = JwtHelper.verify(token);

    // Attach user to request
    req.user = decoded;

    next();
  } catch (error) {
    ResponseHandler.unauthorized(
      res,
      error instanceof Error ? error.message : 'Invalid token'
    );
  }
};

/**
 * Role-based authorization middleware
 * Accepts one or more roles
 */
export const authorize = (...allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      ResponseHandler.unauthorized(res, 'Authentication required');
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      ResponseHandler.forbidden(
        res,
        `Access denied. Required roles: ${allowedRoles.join(', ')}`
      );
      return;
    }

    next();
  };
};

/**
 * Convenience middleware for Admin only
 */
export const requireAdmin = authorize('Admin');

/**
 * Convenience middleware for Student only
 */
export const requireStudent = authorize('Student');

/**
 * Convenience middleware for both Admin and Student
 */
export const requireAuth = [authenticate];

