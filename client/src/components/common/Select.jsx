import styles from './Select.module.scss';

const Select = ({ label, name, children, defaultValue }) => {
  return (
    <div className={styles.selectGroup}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.selectWrapper}>
        <select
          id={name}
          name={name}
          className={styles.select}
          defaultValue={defaultValue}
          readOnly
        >
          {children}
        </select>
      </div>
    </div>
  );
};

export default Select;
