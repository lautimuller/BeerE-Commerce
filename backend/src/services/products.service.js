import products from '../data/products.js';

const getAllProducts = () => {
  return products;
};

const getProductById = (id) => {
  return products.find((product) => product.id === Number(id)) ?? null;
};

export const productsService = {
  getAllProducts,
  getProductById,
};