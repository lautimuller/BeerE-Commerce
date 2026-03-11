import stockPrice from "../data/stock-price.js";

const getStockPriceBySku = (sku) => {
  const data = stockPrice[sku] ?? null;

  if (!data) return null;

  return {
    sku,
    stock: data.stock,
    price: data.price,
    priceInDollars: (data.price / 100).toFixed(2),
  };
};

export const stockPriceService = {
  getStockPriceBySku,
};
