import client from './client.js';

export const fetchStockPrice = (sku) => client.get(`/stock-price/${sku}`);