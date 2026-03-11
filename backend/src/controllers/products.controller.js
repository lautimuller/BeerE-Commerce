import { productsService } from '../services/products.service.js';

const getAll = (req, res) => {
  const products = productsService.getAllProducts();
  res.status(200).json({ data: products });
};

const getById = (req, res) => {
  const { id } = req.params;
  const product = productsService.getProductById(id);

  if (!product) {
    return res.status(404).json({ error: `Product with id "${id}" not found` });
  }

  res.status(200).json({ data: product });
};

export const productsController = {
  getAll,
  getById,
};