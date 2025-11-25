import { Link } from 'react-router-dom';
import styles from './DashboardPage.module.scss';

const DashboardPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Organize, Focus, Clear your mind</h1>
      <div className={styles.cardGrid}>
        <Link to="/todo" className={styles.card}>
          <div className={styles.cardContent}>
            TO
            <br />
            DO
            <br />
            LIST
          </div>
        </Link>

        <Link to="/pomodoro" className={styles.card}>
          <div className={styles.cardContent}>
            PO-
            <br />
            MO-
            <br />
            DORO
          </div>
        </Link>

        <Link to="/music" className={styles.card}>
          <div className={styles.cardContent}>
            LO-
            <br />
            FI
            <br />
            MUSIC
          </div>
        </Link>
      </div>
    </div>
  );
};

export default DashboardPage;
