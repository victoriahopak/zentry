import Button from '../components/common/Button';
import styles from './LandingPage.module.scss';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Focus better</h1>
        <p className={styles.subtitle}>with Zentry</p>
        <Button
          as={Link}
          to="/login"
          variant="light-pill"
          className={styles.button}
        >
          Get started
        </Button>
      </div>
    </div>
  );
};

export default LandingPage;
