// client/src/pages/RegisterPage.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import styles from './AuthForm.module.scss';
import { useAuth } from '../hooks/useAuth';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, loading, error, clearError } = useAuth();

  const [form, setForm] = useState({ username: '', email: '', password: '' });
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
    if (!form.username) errors.username = "Ім'я користувача обов'язкове";
    if (!form.email) errors.email = "Email обов'язковий";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      errors.email = 'Некоректний формат Email';
    if (!form.password) errors.password = "Пароль обов'язковий";
    else if (form.password.length < 6)
      errors.password = 'Пароль має містити мінімум 6 символів';
    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validate();

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    const result = await register(form.email, form.password, form.username);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className={`${styles.authPage} dotted-background`}>
      <div className={styles.authContainer}>
        {/* Ліва панель (Форма) */}
        <div className={styles.authForm}>
          <h2>Registration</h2>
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
              type="text"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={changeHandler}
              error={validationErrors.username}
            />
            <Input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={changeHandler}
              error={validationErrors.email}
            />
            <Input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={changeHandler}
              error={validationErrors.password}
            />
            <Button type="submit" variant="dark-rect" disabled={loading}>
              {loading ? 'Реєстрація...' : 'Register'}
            </Button>
          </form>
        </div>

        {/* Права панель */}
        <div className={styles.authPrompt}>
          <h2>Welcome Back!</h2>
          <p>Already have an account?</p>
          <Button as={Link} to="/login" variant="outline-pill">
            Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
