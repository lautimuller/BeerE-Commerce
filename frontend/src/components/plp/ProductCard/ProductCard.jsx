import { memo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { buildProductSlug } from '@utils/slugify.js';
import { formatPrice, formatRating } from '@utils/formatters.js';
import useCart from '@hooks/useCart.js';
import CartDrawer from '@components/common/CartDrawer/index.js';
import styles from './ProductCard.module.scss';

const ProductCard = memo(({ product, minPrice, rating }) => {
  const navigate    = useNavigate();
  const { addItem } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleCardClick = () => {
    const slug = buildProductSlug(product.id, product.brand);
    navigate(`/product/${slug}`);
  };

  const handleAddClick = (e) => {
    e.stopPropagation();

    const firstSku = product.skus?.[0];
    if (!firstSku) return;

    addItem({
      productId: product.id,
      brand:     product.brand,
      image:     product.image,
      sku:       firstSku.code,
      skuName:   firstSku.name,
      price:     minPrice,
      stock:     firstSku.stock,
    });

    setIsCartOpen(true);
  };

  return (
    <>
      <article className={styles.card} onClick={handleCardClick}>
        <h3 className={styles.brand}>{product.brand}</h3>

        <div className={styles.imageWrapper}>
          <img
            src={product.image}
            alt={product.brand}
            className={styles.image}
            loading="lazy"
          />
        </div>

        <div className={styles.footer}>
          <div className={styles.footerLeft}>
            {rating && (
              <div className={styles.rating}>
                <span className={styles.star}>★</span>
                <span className={styles.ratingValue}>{formatRating(rating)}</span>
              </div>
            )}
            <span className={styles.price}>
              {minPrice ? formatPrice(minPrice) : '—'}
            </span>
          </div>

          <button
            className={styles.addButton}
            onClick={handleAddClick}
            aria-label={`Add ${product.brand} to cart`}
          >
            +
          </button>
        </div>
      </article>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
