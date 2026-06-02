import { Link } from 'react-router-dom';
import styles from './LinkCard.module.scss';

const LinkCard = ({ to, children }) => {
  return (
    <Link to={to} className={styles.linkCard}>
      {children}
    </Link>
  );
};

export default LinkCard;
