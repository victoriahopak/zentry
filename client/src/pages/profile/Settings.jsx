import styles from './ProfilePages.module.scss';
import Button from '../../components/common/Button';
import ToggleSwitch from '../../components/common/ToggleSwitch';
import Select from '../../components/common/Select';

const Settings = () => {
  return (
    <div className={styles.page}>
      <h2 className={styles.title}>Settings</h2>

      <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
        <div className={styles.section}>
          <div className={styles.settingItem}>
            <span>Notifications</span>
            <ToggleSwitch />
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.subtitle}>Pomodoro settings</h3>
          <Select label="Pomodoro duration" name="pomodoro" defaultValue="25">
            <option value="15">15</option>
            <option value="25">25</option>
            <option value="30">30</option>
          </Select>
          <Select label="Short break" name="short_break" defaultValue="5">
            <option value="5">5</option>
            <option value="10">10</option>
          </Select>
          <Select label="Long break" name="long_break" defaultValue="15">
            <option value="15">15</option>
            <option value="20">20</option>
            <option value="30">30</option>
          </Select>
        </div>

        <Button
          type="submit"
          variant="outline-dark"
          className={styles.saveButton}
        >
          Save
        </Button>
      </form>
    </div>
  );
};

export default Settings;
