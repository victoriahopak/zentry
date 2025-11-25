import styles from './ProfilePages.module.scss';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const EditProfile = () => {
  return (
    <div className={styles.page}>
      <h2 className={styles.title}>Edit profile</h2>

      <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
        <div className={styles.section}>
          <span className={styles.label}>Photo</span>
          <div className={styles.photoControls}>
            <div className={styles.avatar}></div>
            <Button variant="outline-dark" className={styles.changeButton}>
              Change
            </Button>
          </div>
        </div>

        <div className={styles.section}>
          <Input
            label="First name"
            variant="dark"
            name="firstname"
            placeholder="Enter your first name"
          />
          <Input
            label="Surname"
            variant="dark"
            name="surname"
            placeholder="Enter your surname"
          />
          <Input
            label="Username"
            variant="dark"
            name="username"
            placeholder="Enter your username"
          />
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

export default EditProfile;
