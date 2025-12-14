import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import styles from './NotFoundPage.module.scss';

const NotFoundPage = () => {
  return (
    <div className={`${styles.container}`}>
      <div className={styles.content}>
        <h1 className={styles.errorCode}>404</h1>
        <h2 className={styles.title}>Lost in Focus?</h2>
        <p className={styles.description}>
          It seems you have gone too far. The page you are looking for does not
          exist. Let's get back to organizing your thoughts.
        </p>
        <Button
          as={Link}
          to="/dashboard"
          variant="light-pill"
          className={styles.homeButton}
        >
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
};

export default NotFoundPage;
