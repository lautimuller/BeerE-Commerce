import { memo } from 'react';
import styles from './AddToCartBar.module.scss';

const AddToCartBar = memo(({ product, selectedSku, stockPrice }) => {
  const handleAddToCart = () => {
    const sku = product.skus.find((s) => s.code === selectedSku);
    window.alert(
      `Add to cart:\nProduct: ${product.brand}\nSize: ${sku?.name}\nSKU: ${selectedSku}\nPrice: $${(stockPrice?.price / 100).toFixed(2)}\nStock: ${stockPrice?.stock}`
    );
  };

  const handleCart = () => {
    window.alert('Cart clicked');
  };

  return (
    <div className={styles.bar}>
      <button
        className={styles.cartIcon}
        onClick={handleCart}
        aria-label="View cart"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 01-8 0" />
        </svg>
      </button>

      <button
        className={styles.addToCart}
        onClick={handleAddToCart}
        aria-label="Add to cart"
      >
        Add to cart
      </button>
    </div>
  );
});

AddToCartBar.displayName = 'AddToCartBar';

export default AddToCartBar;