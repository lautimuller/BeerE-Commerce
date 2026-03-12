import { memo } from 'react';
import { useState } from 'react';
import useCart from '@hooks/useCart.js';
import CartDrawer from '@components/common/CartDrawer/index.js';
import styles from './AddToCartBar.module.scss';

const AddToCartBar = memo(({ product, selectedSku, stockPrice }) => {
  const { addItem, totalItems } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = () => {
    if (!selectedSku || !stockPrice) return;

    const sku = product.skus.find((s) => s.code === selectedSku);

    addItem({
      productId: product.id,
      brand:     product.brand,
      image:     product.image,
      sku:       selectedSku,
      skuName:   sku?.name,
      price:     stockPrice.price,
      stock:     stockPrice.stock,
    });

    setIsCartOpen(true);
  };

  return (
    <>
      <div className={styles.bar}>
        <button
          className={styles.cartIcon}
          onClick={() => setIsCartOpen(true)}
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

          {totalItems > 0 && (
            <span className={styles.cartBadge}>{totalItems}</span>
          )}
        </button>

        <button
          className={styles.addToCart}
          onClick={handleAddToCart}
          disabled={!selectedSku || !stockPrice}
          aria-label="Add to cart"
        >
          Add to cart
        </button>
      </div>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </>
  );
});

AddToCartBar.displayName = 'AddToCartBar';

export default AddToCartBar;