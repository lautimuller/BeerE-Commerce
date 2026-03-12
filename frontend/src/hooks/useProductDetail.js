import { useQuery } from '@tanstack/react-query';
import { fetchProductById } from '@api/products.api.js';

/**
 * Query key for the product detail
 * @param {string} id - The product ID
 * @returns {Array} The query key
 */
export const PRODUCT_DETAIL_QUERY_KEY = (id) => ['products', id];

/**
 * Custom hook to fetch product details by ID
 * @param {string} id - The product ID
 * @returns {Object} The product details
 */
const useProductDetail = (id) => {
  return useQuery({
    queryKey: PRODUCT_DETAIL_QUERY_KEY(id),
    queryFn:  () => fetchProductById(id),
    enabled:  Boolean(id),
    staleTime: 1000 * 60 * 5,
  });
};

export default useProductDetail;
