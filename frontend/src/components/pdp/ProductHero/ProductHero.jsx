import { memo } from 'react';
import styles from './ProductHero.module.scss';

const ProductHero = memo(({ image, brand }) => {
  return (
    <div className={styles.hero}>
      <img
        src={image}
        alt={brand}
        className={styles.image}
      />
    </div>
  );
});

ProductHero.displayName = 'ProductHero';

export default ProductHero;