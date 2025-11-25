import styles from './ProfilePages.module.scss';

const Progress = () => {
  return (
    <div className={styles.page}>
      <h2 className={styles.title}>Progress</h2>

      <div className={styles.section}>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Task completed</span>
          <span className={styles.statValue}>268</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Pomodoro completed</span>
          <span className={styles.statValue}>38</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Goals achieved</span>
          <span className={styles.statValue}>2/3</span>
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.subtitle}>Daily goals</h3>
        <ul className={styles.goalList}>
          <li>Sleep for 8h</li>
          <li>Do exercise every morning</li>
          <li>Read 20 pages everyday</li>
        </ul>
        <button className={styles.addGoal}>+</button>
      </div>
    </div>
  );
};

export default Progress;
