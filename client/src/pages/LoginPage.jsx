// client/src/pages/LoginPage.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import styles from './AuthForm.module.scss';
import { useAuth } from '../hooks/useAuth';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, loading, error, clearError } = useAuth();

  const [form, setForm] = useState({ email: '', password: '' });
  const [validationErrors, setValidationErrors] = useState({});

  const changeHandler = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    if (validationErrors[event.target.name]) {
      setValidationErrors({ ...validationErrors, [event.target.name]: '' });
    }
    if (error) clearError();
  };

  const validate = () => {
    const errors = {};
    if (!form.email) errors.email = "Email обов'язковий";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      errors.email = 'Некоректний формат Email';

    if (!form.password) errors.password = "Пароль обов'язковий";

    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validate();

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    const result = await login(form.email, form.password);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className={`${styles.authPage} dotted-background`}>
      <div className={styles.authContainer}>
        {/* Ліва панель */}
        <div className={styles.authPrompt}>
          <h2>Hello, Welcome!</h2>
          <p>Don't have an account?</p>
          <Button as={Link} to="/register" variant="outline-pill">
            Register
          </Button>
        </div>

        {/* Права панель (Форма) */}
        <div className={styles.authForm}>
          <h2>Login</h2>
          {error && (
            <div
              style={{
                color: '#ff4d4d',
                marginBottom: '15px',
                textAlign: 'center',
              }}
            >
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <Input
              label="Email"
              type="text"
              name="email"
              placeholder="Введіть ваш email"
              value={form.email}
              onChange={changeHandler}
              error={validationErrors.email}
            />
            <Input
              label="Password"
              type="password"
              name="password"
              placeholder="Введіть ваш пароль"
              value={form.password}
              onChange={changeHandler}
              error={validationErrors.password}
            />
            <a href="#" className={styles.forgotLink}>
              Forgot Password?
            </a>
            <Button type="submit" variant="dark-rect" disabled={loading}>
              {loading ? 'Завантаження...' : 'Login'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
