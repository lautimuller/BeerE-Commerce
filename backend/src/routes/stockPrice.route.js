import { Router } from 'express';
import { stockPriceController } from '../controllers/stockPrice.controller.js';

const router = Router();

router.get('/:sku', stockPriceController.getBySku);

export default router;