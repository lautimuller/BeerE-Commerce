import { useQuery } from '@tanstack/react-query';
import { fetchProductById } from '@api/products.api.js';

export const PRODUCT_DETAIL_QUERY_KEY = (id) => ['products', id];

const useProductDetail = (id) => {
  return useQuery({
    queryKey: PRODUCT_DETAIL_QUERY_KEY(id),
    queryFn:  () => fetchProductById(id),
    enabled:  Boolean(id),
    staleTime: 1000 * 60 * 5,
  });
};

export default useProductDetail;
