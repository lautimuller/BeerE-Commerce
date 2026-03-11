import { Router } from 'express';
import { productsController } from '../controllers/products.controller.js';

const router = Router();

router.get('/', productsController.getAll);
router.get('/:id', productsController.getById);

export default router;