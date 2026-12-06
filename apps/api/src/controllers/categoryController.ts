import type { RequestHandler } from 'express';
import * as categoryService from '../services/categoryService';

export const listCategories: RequestHandler = async (_req, res, next) => {
  try {
    const data = await categoryService.listCategories();
    res.json({ data });
  } catch (e) {
    next(e);
  }
};

export const getCategory: RequestHandler = async (req, res, next) => {
  try {
    const data = await categoryService.getCategoryBySlug(String(req.params.slug));
    res.json({ data });
  } catch (e) {
    next(e);
  }
};