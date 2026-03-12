import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '@api/products.api.js';

export const PRODUCTS_QUERY_KEY = ['products'];

const useProducts = () => {
  return useQuery({
    queryKey: PRODUCTS_QUERY_KEY,
    queryFn:  fetchProducts,
    staleTime: 1000 * 60 * 5, // 5 minutes — product catalog rarely changes
  });
};

export default useProducts;