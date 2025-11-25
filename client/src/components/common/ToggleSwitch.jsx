import styles from './ToggleSwitch.module.scss';

const ToggleSwitch = ({ defaultChecked = false }) => {
  return (
    <label className={styles.switch}>
      <input type="checkbox" defaultChecked={defaultChecked} readOnly />
      <span className={styles.slider}></span>
    </label>
  );
};

export default ToggleSwitch;
