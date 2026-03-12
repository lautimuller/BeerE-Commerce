import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './PDPHeader.module.scss';

const PDPHeader = memo(() => {
  const navigate = useNavigate();

  const handleBack = () => navigate('/products');

  const handleMore = () => window.alert('More options');

  return (
    <header className={styles.header}>
      <button
        className={styles.iconButton}
        onClick={handleBack}
        aria-label="Go back"
      >
        ←
      </button>

      <h1 className={styles.title}>Detail</h1>

      <button
        className={styles.iconButton}
        onClick={handleMore}
        aria-label="More options"
      >
        ···
      </button>
    </header>
  );
});

PDPHeader.displayName = 'PDPHeader';

export default PDPHeader;