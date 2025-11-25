import styles from './Input.module.scss';

const Input = ({
  type = 'text',
  name,
  placeholder,
  label,
  variant = 'light',
  wrapperClassName = '',
}) => {
  return (
    <div className={`${styles.inputGroup} ${wrapperClassName}`}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label}
        </label>
      )}
      <input
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        className={`${styles.input} ${styles[variant]}`}
        readOnly
      />
    </div>
  );
};

export default Input;
