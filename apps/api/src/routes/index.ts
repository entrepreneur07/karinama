import { Router } from 'express';
import { adminAuth } from '../middleware/adminAuth';
import * as categoryController from '../controllers/categoryController';
import * as artistController from '../controllers/artistController';
import * as productController from '../controllers/productController';
import * as inquiryController from '../controllers/inquiryController';
import { z } from 'zod';
import { ProductStatus } from '@prisma/client';

const router = Router();

router.get('/categories', categoryController.listCategories);
router.get('/categories/:slug', categoryController.getCategory);
router.get('/artists', artistController.listArtists);
router.get('/artists/:slug', artistController.getArtist);
router.get('/objects', productController.listProducts);
router.get('/objects/:slug', productController.getProduct);
router.post('/inquiries', inquiryController.createInquiry);

const productBodySchema = z.object({
  slug: z.string().min(1).max(80).regex(/^[a-z0-9-]+$/),
  name: z.string().min(1).max(200),
  categoryId: z.string().min(1),
  artistId: z.string().min(1),
  description: z.string().min(1),
  storyExcerpt: z.string().optional(),
  materials: z.string().min(1),
  artform: z.string().min(1),
  giTag: z.string().optional(),
  provenance: z.string().min(1),
  authenticityNotes: z.string().min(1),
  careInstructions: z.string().optional(),
  complianceNotes: z.string().optional(),
  dimensionsIn: z.string().optional(),
  dimensionsCm: z.string().optional(),
  weightGrams: z.number().int().positive().optional(),
  clusterLocation: z.string().optional(),
  priceUsdCents: z.number().int().positive().optional(),
  status: z.nativeEnum(ProductStatus).optional(),
  leadTimeDays: z.number().int().positive().optional(),
  leadTimeNote: z.string().optional(),
  specifications: z.record(z.string()).optional(),
  images: z.array(z.string().min(1)).optional(),
  sortOrder: z.number().int().optional(),
});

function validateProductBody(required: boolean) {
  return (req: import('express').Request, _res: import('express').Response, next: import('express').NextFunction) => {
    try {
      if (required) {
        req.body = productBodySchema.parse(req.body);
      } else {
        req.body = productBodySchema.partial().parse(req.body);
      }
      next();
    } catch (e) {
      next(e);
    }
  };
}

router.post('/admin/objects', adminAuth, validateProductBody(true), productController.createProduct);
router.patch('/admin/objects/:id', adminAuth, validateProductBody(false), productController.updateProduct);
router.delete('/admin/objects/:id', adminAuth, productController.deleteProduct);

export default router;