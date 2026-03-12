import { useMemo } from 'react';
import useProducts from '@hooks/useProducts.js';
import { PLPHeader, ProductGrid } from '@components/plp/index.js';
import { Loader, ErrorBoundary } from '@components/common/index.js';
import styles from './PLP.module.scss';

const PLPContent = () => {
  const { data: products, isLoading, isError, error } = useProducts();

  const enrichedProducts = useMemo(() => {
    if (!products) return [];
    return products;
  }, [products]);

  if (isLoading) return <Loader fullScreen />;

  if (isError) {
    window.alert(`Error loading products: ${error.message}`);
    return null;
  }

  return (
    <div className={styles.page}>
      <PLPHeader />
      <main>
        <ProductGrid products={enrichedProducts} />
      </main>
    </div>
  );
};

const PLP = () => {
  return (
    <ErrorBoundary>
      <PLPContent />
    </ErrorBoundary>
  );
};

export default PLP;