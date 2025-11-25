import Checkbox from '../components/common/Checkbox';
import OtherCard from '../components/common/OtherCard.jsx';
import styles from './TodoPage.module.scss';

const TodoPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.todoListWrapper}>
        <h2 className={styles.todoTitle}>TO DO LIST</h2>
        <div className={styles.todoList}>
          <Checkbox label="e.g. read a book" />
        </div>
      </div>

      <h2 className={styles.matrixTitle}>
        Prioritization matrix
        <span className={styles.infoIcon} title="Eisenhower Matrix">
          ⓘ
        </span>
      </h2>
      <div className={styles.matrixGrid}>
        <div className={styles.matrixQuadrant}>
          <h3 className={styles.quadrantTitle}>URGENT & IMPORTANT</h3>
          <Checkbox label="math" />
        </div>

        <div className={styles.matrixQuadrant}>
          <h3 className={styles.quadrantTitle}>IMPORTANT & NOT URGENT</h3>
          <Checkbox label="english" />
        </div>

        <div className={styles.matrixQuadrant}>
          <h3 className={styles.quadrantTitle}>URGENT & NOT IMPORTANT</h3>
          <Checkbox label="lab 1" />
        </div>

        <div className={styles.matrixQuadrant}>
          <h3 className={styles.quadrantTitle}>NOT URGENT & NOT IMPORTENT</h3>
          <Checkbox label="science" />
        </div>
      </div>

      <div className={styles.otherLinks}>
        <OtherCard to="/pomodoro">POMODORO</OtherCard>
        <OtherCard to="/music">LO-FI MUSIC</OtherCard>
      </div>
    </div>
  );
};

export default TodoPage;
