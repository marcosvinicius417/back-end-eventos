import { NextFunction, Request, Response } from 'express';
import { ZodObject } from 'zod';

export const validate = (schema: ZodObject) => (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = schema.safeParse(req.body);

    if (!result.success) {

      return res.status(400).json({
        errors: result.error.issues.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }))
      });
    }

    req.body = result.data;
    return next();
  } catch (error) {
    return res.status(500).json({ message: 'Erro de validação' });
  }
};