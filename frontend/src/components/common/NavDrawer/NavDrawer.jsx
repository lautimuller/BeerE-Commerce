import { memo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useCart from '@hooks/useCart.js';
import styles from './NavDrawer.module.scss';
import config from '@config/env.js';

const NAV_LINKS = [
  { label: 'Products',  path: '/',  icon: '🏠' },
  { label: 'My Cart',   path: null,         icon: '🛒' },
];

const INFO_LINKS = [
  { label: 'About',   icon: 'ℹ️' },
  { label: 'Contact', icon: '📞' },
];

const NavDrawer = memo(({ isOpen, onClose, onOpenCart }) => {
  const navigate      = useNavigate();
  const location      = useLocation();
  const { totalItems } = useCart();

  const handleNavClick = (path) => {
    if (!path) {
      onClose();
      onOpenCart();
      return;
    }
    navigate(path);
    onClose();
  };

  const handleInfoClick = (label) => {
    window.alert(`${label} — coming soon`);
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

        {/* Branding */}
        <div className={styles.branding}>
          <span className={styles.brandIcon}>🍺</span>
          <span className={styles.brandName}>Beer Store</span>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        {/* User */}
        <div className={styles.user}>
          <div className={styles.userAvatar}>
            <img
              src={config.userAvatar}
              alt="User avatar"
              className={styles.userAvatarImg}
            />
          </div>
          <div className={styles.userInfo}>
            <p className={styles.userGreeting}>Welcome back,</p>
            <p className={styles.userName}>Mr. Michael</p>
          </div>
        </div>

        <div className={styles.divider} />

        {/* Nav links */}
        <nav className={styles.nav}>
          {NAV_LINKS.map(({ label, path, icon }) => {
            const isActive = path && location.pathname === path;
            const isCart   = label === 'My Cart';

            return (
              <button
                key={label}
                className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                onClick={() => handleNavClick(path)}
              >
                <span className={styles.navIcon}>{icon}</span>
                <span className={styles.navLabel}>{label}</span>
                {isCart && totalItems > 0 && (
                  <span className={styles.cartBadge}>{totalItems}</span>
                )}
                {isActive && <span className={styles.activeIndicator} />}
              </button>
            );
          })}
        </nav>

        <div className={styles.divider} />

        {/* Info links */}
        <nav className={styles.nav}>
          {INFO_LINKS.map(({ label, icon }) => (
            <button
              key={label}
              className={styles.navItem}
              onClick={() => handleInfoClick(label)}
            >
              <span className={styles.navIcon}>{icon}</span>
              <span className={styles.navLabel}>{label}</span>
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className={styles.drawerFooter}>
          <p className={styles.version}>Beer E-Commerce v1.0.0</p>
        </div>

      </aside>
    </>
  );
});

NavDrawer.displayName = 'NavDrawer';

export default NavDrawer;