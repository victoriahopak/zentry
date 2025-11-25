import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import styles from './AuthForm.module.scss';

const RegisterPage = () => {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.panel}>
          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <h2 className={styles.formTitle}>Registration</h2>
            <Input type="text" name="username" placeholder="Username" />
            <Input type="email" name="email" placeholder="Email" />
            <Input type="password" name="password" placeholder="Password" />
            <Button
              as={Link}
              to="/dashboard"
              variant="dark-rect"
              className={styles.button}
            >
              Register
            </Button>
          </form>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelContent}>
            <h1 className={styles.title}>Welcome Back!</h1>
            <p className={styles.subtitle}>Already have an account?</p>
            <Button
              as={Link}
              to="/login"
              variant="outline-pill"
              className={styles.button}
            >
              Login
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
