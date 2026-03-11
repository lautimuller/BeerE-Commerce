import { stockPriceService } from '../services/stockPrice.service.js';

const getBySku = (req, res) => {
  const { sku } = req.params;
  const stockPrice = stockPriceService.getStockPriceBySku(sku);

  if (!stockPrice) {
    return res.status(404).json({ error: `SKU "${sku}" not found` });
  }

  res.status(200).json({ data: stockPrice });
};

export const stockPriceController = {
  getBySku,
};