import Button from '../components/common/Button';
import MoodCard from '../components/common/MoodCard'; // Імпортуємо MoodCard
import OtherCard from '../components/common/OtherCard';
import styles from './PomodoroPage.module.scss';

const PomodoroPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.tabs}>
          <Button variant="light-pill">Pomodoro</Button>
          <Button variant="light-pill">Short break</Button>
          <Button variant="light-pill">Long break</Button>
        </div>

        <div className={styles.timer}>25:00</div>

        <Button variant="light-pill" className={styles.startButton}>
          Start
        </Button>

        <p className={styles.focusText}>Time to focus!</p>
      </div>

      <div className={styles.moodContainer}>
        <h2 className={styles.moodTitle}>Set the Mood</h2>

        <div className={styles.arrowLeft}>&#10094;</div>

        <div className={styles.moodGrid}>
          <MoodCard />
          <MoodCard />
          <MoodCard />
          <MoodCard />
        </div>

        <div className={styles.arrowRight}>&#10095;</div>
      </div>

      <div className={styles.otherLinks}>
        <OtherCard to="/todo">TO DO LIST</OtherCard>
        <OtherCard to="/music">LO-FI MUSIC</OtherCard>
      </div>
    </div>
  );
};

export default PomodoroPage;
