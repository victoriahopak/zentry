// client/src/pages/PomodoroPage.jsx
import { useState, useEffect, useRef } from 'react';
import Button from '../components/common/Button';
import MoodCard from '../components/common/MoodCard';
import LinkCard from '../components/common/LinkCard';
import styles from './PomodoroPage.module.scss';

// Налаштування часу (у секундах)
const MODES = {
  pomodoro: { label: 'Pomodoro', time: 25 * 60 },
  short: { label: 'Short break', time: 5 * 60 },
  long: { label: 'Long break', time: 15 * 60 },
};

const PomodoroPage = () => {
  const [activeMode, setActiveMode] = useState('pomodoro');
  const [timeLeft, setTimeLeft] = useState(MODES.pomodoro.time);
  const [isRunning, setIsRunning] = useState(false);

  // Використовуємо useRef для зберігання ID інтервалу
  const timerRef = useRef(null);

  // Функція форматування часу (MM:SS)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Перемикання старт/пауза
  const handleStartStop = () => {
    setIsRunning((prev) => !prev);
  };

  // Зміна режиму
  const handleModeChange = (mode) => {
    setIsRunning(false);
    setActiveMode(mode);
    setTimeLeft(MODES[mode].time);
  };

  // Ефект таймера
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Таймер завершився
      setIsRunning(false);
      clearInterval(timerRef.current);
      // Звуковий сигнал (можна додати реальний звук через Audio API)
      alert('Час вийшов!');
    }

    // Очищення інтервалу при розмонтуванні
    return () => clearInterval(timerRef.current);
  }, [isRunning, timeLeft]);

  return (
    <div className={styles.container}>
      {/* 1. КАРТКА ТАЙМЕРА */}
      <div className={styles.card}>
        <div className={styles.tabs}>
          <Button
            variant="light-pill"
            onClick={() => handleModeChange('pomodoro')}
            style={{ opacity: activeMode === 'pomodoro' ? 1 : 0.6 }}
          >
            Pomodoro
          </Button>
          <Button
            variant="light-pill"
            onClick={() => handleModeChange('short')}
            style={{ opacity: activeMode === 'short' ? 1 : 0.6 }}
          >
            Short break
          </Button>
          <Button
            variant="light-pill"
            onClick={() => handleModeChange('long')}
            style={{ opacity: activeMode === 'long' ? 1 : 0.6 }}
          >
            Long break
          </Button>
        </div>

        <div className={styles.timer}>{formatTime(timeLeft)}</div>

        <Button
          variant="light-pill"
          className={styles.startButton}
          onClick={handleStartStop}
        >
          {isRunning ? 'Pause' : 'Start'}
        </Button>

        <p className={styles.focusText}>
          {isRunning ? 'Stay focused!' : 'Time to focus!'}
        </p>
      </div>

      {/* 2. НАСТРІЙ (Музика) */}
      <div className={styles.moodContainer}>
        <h2 className={styles.moodTitle}>Set the Mood</h2>
        <div className={styles.arrowLeft}>&#10094;</div>
        <div className={styles.moodGrid}>
          <MoodCard title="Autumn Jazz" duration="1:01:26" variant="autumn" />
          <MoodCard
            title="ACADEMIC BROWN"
            subtitle="BROWN NOISE"
            duration="1:00:13"
            variant="brown"
          />
        </div>
        <div className={styles.arrowRight}>&#10095;</div>
      </div>

      {/* 3. ІНШІ ПОСИЛАННЯ */}
      <div className={styles.otherLinks}>
        <LinkCard to="/todo">TO DO LIST</LinkCard>
        <LinkCard to="/music">LO-FI MUSIC</LinkCard>
      </div>
    </div>
  );
};

export default PomodoroPage;
