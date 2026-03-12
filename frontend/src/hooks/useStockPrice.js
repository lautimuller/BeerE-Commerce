import { useQuery } from '@tanstack/react-query';
import { fetchStockPrice } from '@api/stockPrice.api.js';

/**
 * Query key for the stock price
 * @param {string} sku - The SKU
 * @returns {Array} The query key
 */
export const STOCK_PRICE_QUERY_KEY = (sku) => ['stock-price', sku];

/**
 * Custom hook to fetch the stock price for a given SKU
 * @param {string} sku - The SKU
 * @returns {Object} The stock price
 */
const useStockPrice = (sku) => {
  return useQuery({
    queryKey: STOCK_PRICE_QUERY_KEY(sku),
    queryFn:  () => fetchStockPrice(sku),
    enabled:  Boolean(sku),          // never runs if sku is undefined
    staleTime: 0,                    // always consider stock/price stale
    refetchInterval: 1000 * 5,       // poll every 5 seconds ✅
    refetchIntervalInBackground: true, // keep polling even if tab is not focused
  });
};

export default useStockPrice;