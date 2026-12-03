import type { RequestHandler } from 'express';
import { AppError } from '../errors/AppError';

export const notFound: RequestHandler = (req, _res, next) => {
  next(new AppError(`Not found: ${req.method} ${req.path}`, { statusCode: 404, code: 'NOT_FOUND' }));
};