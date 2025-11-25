import styles from './ProfilePages.module.scss';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { Eye } from 'lucide-react';

const AccountManagement = () => {
  return (
    <div className={styles.page}>
      <h2 className={styles.title}>Account management</h2>

      <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
        <div className={styles.section}>
          <Input
            label="Email"
            type="email"
            variant="dark"
            name="email"
            placeholder="Enter your email"
          />
        </div>

        <div className={styles.section}>
          <div className={styles.passwordWrapper}>
            <Input
              label="Password"
              type="password"
              variant="dark"
              name="password"
              placeholder="Enter new password"
              wrapperClassName={styles.passwordInput}
            />
            <Button variant="outline-dark" className={styles.changeButton}>
              Change
            </Button>
            <Eye size={20} className={styles.eyeIcon} />
          </div>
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

export default AccountManagement;
