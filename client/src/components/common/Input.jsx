import styles from './Input.module.scss';

const Input = ({
  type = 'text',
  name,
  placeholder,
  label,
  variant = 'light',
  wrapperClassName = '',
  value,
  onChange,
  error,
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
        className={`${styles.input} ${styles[variant]} ${error ? styles.inputError : ''}`}
        value={value}
        onChange={onChange}
      />
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};

export default Input;
