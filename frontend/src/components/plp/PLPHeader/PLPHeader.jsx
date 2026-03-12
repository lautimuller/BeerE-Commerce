import { memo, useState } from 'react';
import { NavDrawer, CartDrawer } from '@components/common/index.js';
import config from '@config/env.js';
import styles from './PLPHeader.module.scss';

const PLPHeader = memo(() => {
  const [isNavOpen,  setIsNavOpen]  = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.topBar}>
          <button
            className={styles.menuButton}
            onClick={() => setIsNavOpen(true)}
            aria-label="Open menu"
          >
            <span className={styles.menuLine} />
            <span className={styles.menuLine} />
            <span className={styles.menuLine} />
          </button>

          <div
            className={styles.avatar}
            onClick={() => setIsNavOpen(true)}
            role="button"
            aria-label="Open menu"
          >
            <img
              src={config.userAvatar}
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

      <NavDrawer
        isOpen={isNavOpen}
        onClose={() => setIsNavOpen(false)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </>
  );
});

PLPHeader.displayName = 'PLPHeader';

export default PLPHeader;