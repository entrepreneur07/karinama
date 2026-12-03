import type { RequestHandler } from 'express';
import { z } from 'zod';
import * as inquiryService from '../services/inquiryService';

const inquirySchema = z.object({
  type: z.enum(['trade', 'artisan', 'general']).default('trade'),
  name: z.string().min(1).max(120),
  email: z.string().email().max(200),
  message: z.string().min(10).max(5000),
});

export const createInquiry: RequestHandler = async (req, res, next) => {
  try {
    const body = inquirySchema.parse(req.body);
    const data = await inquiryService.createInquiry(body);
    res.status(201).json({ data: { id: data.id, ok: true } });
  } catch (e) {
    next(e);
  }
};