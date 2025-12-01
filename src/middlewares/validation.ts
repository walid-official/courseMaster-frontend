import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { ResponseHandler } from '../utils/response';

/**
 * Validation middleware using Zod
 * Validates request body, query, and params together
 * Schema should be: z.object({ body: ..., query: ..., params: ... })
 */
export const validate = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessages = error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        }));

        return ResponseHandler.badRequest(
          res,
          'Validation failed',
          JSON.stringify(errorMessages)
        );
      }
      next(error);
    }
  };
};

/**
 * Validate only request body
 */
export const validateBody = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessages = error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        }));

        return ResponseHandler.badRequest(
          res,
          'Validation failed',
          JSON.stringify(errorMessages)
        );
      }
      next(error);
    }
  };
};

/**
 * Validate only request query parameters
 */
export const validateQuery = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.query = schema.parse(req.query);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessages = error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        }));

        return ResponseHandler.badRequest(
          res,
          'Validation failed',
          JSON.stringify(errorMessages)
        );
      }
      next(error);
    }
  };
};

/**
 * Validate only request params
 */
export const validateParams = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.params = schema.parse(req.params);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessages = error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        }));

        return ResponseHandler.badRequest(
          res,
          'Validation failed',
          JSON.stringify(errorMessages)
        );
      }
      next(error);
    }
  };
};

