import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { buildProductSlug } from '@utils/slugify.js';
import { formatPrice, formatRating } from '@utils/formatters.js';
import styles from './ProductCard.module.scss';

const ProductCard = memo(({ product, minPrice, rating }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    const slug = buildProductSlug(product.id, product.brand);
    navigate(`/product/${slug}`);
  };

  const handleAddClick = (e) => {
    e.stopPropagation();
    window.alert(`Add to cart: ${product.brand}`);
  };

  return (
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
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;