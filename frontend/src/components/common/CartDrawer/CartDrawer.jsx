import { memo } from 'react';
import useCart from '@hooks/useCart.js';
import { formatPrice } from '@utils/formatters.js';
import styles from './CartDrawer.module.scss';

const CartItem = memo(({ item, onRemove, onUpdateQty }) => (
  <div className={styles.item}>
    <img src={item.image} alt={item.brand} className={styles.itemImage} />

    <div className={styles.itemInfo}>
      <p className={styles.itemBrand}>{item.brand}</p>
      <p className={styles.itemSku}>{item.skuName}</p>
      <p className={styles.itemPrice}>{formatPrice(item.price)}</p>
    </div>

    <div className={styles.itemActions}>
      <div className={styles.qtyControl}>
        <button
          className={styles.qtyButton}
          onClick={() => onUpdateQty(item.sku, item.quantity - 1)}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className={styles.qty}>{item.quantity}</span>
        <button
          className={styles.qtyButton}
          onClick={() => onUpdateQty(item.sku, item.quantity + 1)}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <button
        className={styles.removeButton}
        onClick={() => onRemove(item.sku)}
        aria-label="Remove item"
      >
        ✕
      </button>
    </div>
  </div>
));

CartItem.displayName = 'CartItem';

const CartDrawer = memo(({ isOpen, onClose }) => {
  const { items, totalItems, totalPrice, removeItem, updateQty, clearCart } = useCart();

  const handleCheckout = () => {
    window.alert(
      `Checkout:\n${items
        .map((i) => `• ${i.brand} (${i.skuName}) x${i.quantity} — ${formatPrice(i.price * i.quantity)}`)
        .join('\n')}\n\nTotal: ${formatPrice(totalPrice)}`
    );
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`${styles.overlay} ${isOpen ? styles.overlayVisible : ''}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}>
        <div className={styles.drawerHeader}>
          <h2 className={styles.drawerTitle}>
            Cart
            {totalItems > 0 && (
              <span className={styles.badge}>{totalItems}</span>
            )}
          </h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <p>Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className={styles.itemsList}>
              {items.map((item) => (
                <CartItem
                  key={item.sku}
                  item={item}
                  onRemove={removeItem}
                  onUpdateQty={updateQty}
                />
              ))}
            </div>

            <div className={styles.drawerFooter}>
              <div className={styles.totalRow}>
                <span className={styles.totalLabel}>Total</span>
                <span className={styles.totalValue}>{formatPrice(totalPrice)}</span>
              </div>

              <button
                className={styles.checkoutButton}
                onClick={handleCheckout}
              >
                Checkout
              </button>

              <button
                className={styles.clearButton}
                onClick={clearCart}
              >
                Clear cart
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
});

CartDrawer.displayName = 'CartDrawer';

export default CartDrawer;