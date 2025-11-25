import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import styles from './AuthForm.module.scss';

const LoginPage = () => {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.panel}>
          <div className={styles.panelContent}>
            <h1 className={styles.title}>Hello, Welcome!</h1>
            <p className={styles.subtitle}>Don't have an account?</p>
            <Button
              as={Link}
              to="/register"
              variant="outline-pill"
              className={styles.button}
            >
              Register
            </Button>
          </div>
        </div>

        <div className={styles.panel}>
          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <h2 className={styles.formTitle}>Login</h2>
            <Input type="text" name="username" placeholder="Username" />
            <Input type="password" name="password" placeholder="Password" />
            <a href="#" className={styles.forgotLink}>
              Forgot Password?
            </a>
            <Button
              as={Link}
              to="/dashboard"
              variant="dark-rect"
              className={styles.button}
            >
              Login
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
