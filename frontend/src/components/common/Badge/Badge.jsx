import styles from './Badge.module.scss';

const Badge = ({ icon, value }) => {
  if (value === null || value === undefined) return null;

  return (
    <div className={styles.badge}>
      {icon && <span className={styles.icon}>{icon}</span>}
      <span className={styles.value}>{value}</span>
    </div>
  );
};

export default Badge;