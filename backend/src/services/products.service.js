import products from '../data/products.js';
import stockPrice from '../data/stock-price.js';

const enrichProductWithMinPrice = (product) => {
  const prices = product.skus
    .map((sku) => stockPrice[sku.code]?.price)
    .filter((price) => typeof price === 'number');

  const minPrice = prices.length ? Math.min(...prices) : null;

  return {
    ...product,
    minPrice,
  };
};

const getAllProducts = () => {
  return products.map(enrichProductWithMinPrice);
};

const getProductById = (id) => {
  const product = products.find((p) => p.id === Number(id)) ?? null;
  if (!product) return null;
  return enrichProductWithMinPrice(product);
};

export const productsService = {
  getAllProducts,
  getProductById,
};