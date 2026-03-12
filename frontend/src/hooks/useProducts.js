import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '@api/products.api.js';

/**
 * Query key for the products
 * @returns {Array} The query key
 */
export const PRODUCTS_QUERY_KEY = ['products'];

/**
 * Custom hook to fetch all products
 * @returns {Object} The products
 */
const useProducts = () => {
  return useQuery({
    queryKey: PRODUCTS_QUERY_KEY,
    queryFn:  fetchProducts,
    staleTime: 1000 * 60 * 5, // 5 minutes — product catalog rarely changes
  });
};

export default useProducts;