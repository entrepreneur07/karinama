import type { RequestHandler } from 'express';
import { config } from '../config';
import { AppError } from '../errors/AppError';

export const adminAuth: RequestHandler = (req, _res, next) => {
  const key = req.header('x-admin-key') ?? req.header('authorization')?.replace(/^Bearer\s+/i, '');
  if (!config.adminApiKey || key !== config.adminApiKey) {
    next(new AppError('Unauthorized', { statusCode: 401, code: 'UNAUTHORIZED' }));
    return;
  }
  next();
};