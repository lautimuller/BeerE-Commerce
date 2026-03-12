import { memo } from 'react';
import ProductCard from '../ProductCard/ProductCard.jsx';
import styles from './ProductGrid.module.scss';

const ProductGrid = memo(({ products }) => {
  return (
    <section className={styles.grid}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          minPrice={product.minPrice}
          rating={product.rating}
        />
      ))}
    </section>
  );
});

ProductGrid.displayName = 'ProductGrid';

export default ProductGrid;