import { Link } from 'react-router-dom';
import styles from './Button.module.scss';

const Button = ({
  children,
  onClick,
  variant = 'dark-rect',
  type = 'button',
  as: Component = 'button',
  to,
  className = '',
}) => {
  const buttonClass = `${styles.btn} ${styles[variant]} ${className}`;

  if (Component === Link) {
    return (
      <Link to={to} className={buttonClass}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={buttonClass} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
