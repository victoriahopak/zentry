import styles from './MoodCard.module.scss';

const MoodCard = () => {
  return (
    <div className={`${styles.moodCard}`}>
      <div className={styles.content}></div>
    </div>
  );
};

export default MoodCard;
