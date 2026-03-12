import client from './client.js';

export const fetchProducts = () => client.get('/products');

export const fetchProductById = (id) => client.get(`/products/${id}`);