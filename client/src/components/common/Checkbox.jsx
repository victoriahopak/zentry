import styles from './Checkbox.module.scss';

const Checkbox = ({ label, defaultChecked = false }) => {
  return (
    <label className={styles.label}>
      <input
        type="checkbox"
        className={styles.input}
        defaultChecked={defaultChecked}
        readOnly
      />
      <span className={styles.checkmark}></span>
      <span className={styles.labelText}>{label}</span>
    </label>
  );
};

export default Checkbox;
