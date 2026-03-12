import { memo } from 'react';
import { formatPrice } from '@utils/formatters.js';
import styles from './StockPriceInfo.module.scss';

const StockPriceInfo = memo(({ brand, origin, stockPrice, isLoading }) => {
  const price = stockPrice ? formatPrice(stockPrice.price) : '—';
  const stock = stockPrice ? stockPrice.stock : '—';

  return (
    <div className={styles.wrapper}>
      <div className={styles.topRow}>
        <h2 className={styles.brand}>{brand}</h2>
        <span className={styles.price}>
          {isLoading ? '...' : price}
        </span>
      </div>

      <p className={styles.meta}>
        <span>Origin: {origin}</span>
        <span className={styles.divider}>|</span>
        <span>Stock: {isLoading ? '...' : stock}</span>
      </p>
    </div>
  );
});

StockPriceInfo.displayName = 'StockPriceInfo';

export default StockPriceInfo;