import type { RequestHandler } from 'express';
import * as chronicleService from '../services/chronicleService';

export const listChronicles: RequestHandler = async (_req, res, next) => {
  try {
    const data = await chronicleService.listChronicles();
    res.json({ data });
  } catch (e) {
    next(e);
  }
};

export const getChronicle: RequestHandler = async (req, res, next) => {
  try {
    const data = await chronicleService.getChronicleBySlug(String(req.params.slug));
    res.json({ data });
  } catch (e) {
    next(e);
  }
};