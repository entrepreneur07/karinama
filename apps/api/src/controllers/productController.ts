import type { RequestHandler } from 'express';
import { ProductStatus } from '@prisma/client';
import * as productService from '../services/productService';

export const listProducts: RequestHandler = async (req, res, next) => {
  try {
    const status = req.query.status as ProductStatus | undefined;
    const chronicleSlug = req.query.chronicle as string | undefined;
    const data = await productService.listProducts({ status, chronicleSlug });
    res.json({ data });
  } catch (e) {
    next(e);
  }
};

export const getProduct: RequestHandler = async (req, res, next) => {
  try {
    const data = await productService.getProductBySlug(String(req.params.slug));
    res.json({ data });
  } catch (e) {
    next(e);
  }
};

export const createProduct: RequestHandler = async (req, res, next) => {
  try {
    const data = await productService.createProduct(req.body);
    res.status(201).json({ data });
  } catch (e) {
    next(e);
  }
};

export const updateProduct: RequestHandler = async (req, res, next) => {
  try {
    const data = await productService.updateProduct(String(req.params.id), req.body);
    res.json({ data });
  } catch (e) {
    next(e);
  }
};

export const deleteProduct: RequestHandler = async (req, res, next) => {
  try {
    await productService.deleteProduct(String(req.params.id));
    res.status(204).end();
  } catch (e) {
    next(e);
  }
};