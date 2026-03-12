import { memo } from 'react';
import styles from './SizeSelector.module.scss';

const SizeSelector = memo(({ skus, selectedSku, onSelect }) => {
  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>Size</h3>
      <div className={styles.options}>
        {skus.map((sku) => (
          <button
            key={sku.code}
            className={`${styles.option} ${
              selectedSku === sku.code ? styles.selected : ''
            }`}
            onClick={() => onSelect(sku.code)}
            aria-pressed={selectedSku === sku.code}
          >
            {sku.name}
          </button>
        ))}
      </div>
    </div>
  );
});

SizeSelector.displayName = 'SizeSelector';

export default SizeSelector;