import type { RequestHandler } from 'express';
import * as artistService from '../services/artistService';

export const listArtists: RequestHandler = async (_req, res, next) => {
  try {
    const data = await artistService.listArtists();
    res.json({ data });
  } catch (e) {
    next(e);
  }
};

export const getArtist: RequestHandler = async (req, res, next) => {
  try {
    const data = await artistService.getArtistBySlug(String(req.params.slug));
    res.json({ data });
  } catch (e) {
    next(e);
  }
};