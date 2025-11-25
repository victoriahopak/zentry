import styles from './MusicPage.module.scss';
import { Play, SkipBack, SkipForward } from 'lucide-react';
import MoodCard from '../components/common/MoodCard';
import OtherCard from '../components/common/OtherCard.jsx';

const MusicPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.playerCard}>
        <h2 className={styles.playerTitle}>WHITE NOISE</h2>
        <div className={styles.playerTimeline}>
          <div className={styles.playerTimelineProgress}></div>
        </div>
        <div className={styles.playerControls}>
          <SkipBack size={32} className={styles.icon} />
          <Play size={40} className={styles.icon} />
          <SkipForward size={32} className={styles.icon} />
        </div>
      </div>

      <div className={styles.moodContainer}>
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
        <OtherCard to="/pomodoro">POMODORO</OtherCard>
      </div>
    </div>
  );
};

export default MusicPage;
