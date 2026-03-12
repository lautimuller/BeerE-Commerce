import { memo, useState } from 'react';
import styles from './ProductDescription.module.scss';

const TRUNCATE_LENGTH = 120;

const ProductDescription = memo(({ information }) => {
  const [expanded, setExpanded] = useState(false);

  const isLong         = information?.length > TRUNCATE_LENGTH;
  const displayedText  = expanded || !isLong
    ? information
    : `${information.slice(0, TRUNCATE_LENGTH)}`;

  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>Description</h3>
      <p className={styles.text}>
        {displayedText}
        {isLong && !expanded && (
          <>
            {'... '}
            <button
              className={styles.readMore}
              onClick={() => setExpanded(true)}
            >
              Read more
            </button>
          </>
        )}
        {isLong && expanded && (
          <>
            {' '}
            <button
              className={styles.readMore}
              onClick={() => setExpanded(false)}
            >
              Read less
            </button>
          </>
        )}
      </p>
    </div>
  );
});

ProductDescription.displayName = 'ProductDescription';

export default ProductDescription;