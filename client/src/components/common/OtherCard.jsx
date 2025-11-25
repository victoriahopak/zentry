import { Link } from 'react-router-dom';
import styles from './OtherCard.module.scss';

const OtherCard = ({ children, to }) => {
  return (
    <Link to={to} className={styles.otherCard}>
      <div className={styles.content}>{children}</div>
    </Link>
  );
};

export default OtherCard;
