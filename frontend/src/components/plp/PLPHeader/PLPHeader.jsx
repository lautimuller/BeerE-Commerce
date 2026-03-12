import { memo } from 'react';
import styles from './PLPHeader.module.scss';

const PLPHeader = memo(() => {
  const handleMenuClick = () => {
    window.alert('Menu clicked');
  };

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <button
          className={styles.menuButton}
          onClick={handleMenuClick}
          aria-label="Open menu"
        >
          <span className={styles.menuLine} />
          <span className={styles.menuLine} />
          <span className={styles.menuLine} />
        </button>

        <div className={styles.avatar} aria-label="User profile">
          <img
            src="https://i.pravatar.cc/40"
            alt="User avatar"
            className={styles.avatarImage}
          />
        </div>
      </div>

      <div className={styles.greeting}>
        <p className={styles.greetingSubtitle}>Hi Mr. Michael,</p>
        <h1 className={styles.greetingTitle}>Welcome Back!</h1>
      </div>

      <h2 className={styles.sectionTitle}>Our Products</h2>
    </header>
  );
});

PLPHeader.displayName = 'PLPHeader';

export default PLPHeader;