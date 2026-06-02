import { useState, useCallback, useEffect } from 'react';
import { useFetch } from './useFetch';

export const useAuth = () => {
  const { loading, request, error, clearError } = useFetch();
  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [ready, setReady] = useState(false);

  // Збереження даних користувача
  const loginUser = useCallback((accessToken, id) => {
    setToken(accessToken);
    setUserId(id);
    setIsAuthenticated(true);
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('userId', id);
  }, []);

  // Логіка входу
  const login = useCallback(
    async (email, password) => {
      try {
        const data = await request('/login', 'POST', { email, password });
        if (data && data.accessToken) {
          loginUser(data.accessToken, data.user.id);
          return { success: true };
        }
      } catch (e) {
        return { success: false, error: e.message };
      }
    },
    [request, loginUser]
  );

  // Логіка реєстрації
  const register = useCallback(
    async (email, password, username) => {
      try {
        const data = await request('/register', 'POST', {
          email,
          password,
          username,
        });
        if (data && data.accessToken) {
          loginUser(data.accessToken, data.user.id);
          return { success: true };
        }
      } catch (e) {
        return { success: false, error: e.message };
      }
    },
    [request, loginUser]
  );

  // Логіка виходу
  const logout = useCallback(() => {
    setToken(null);
    setUserId(null);
    setIsAuthenticated(false);
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userId');
  }, []);

  // Перевірка наявності сесії при завантаженні додатку
  useEffect(() => {
    const storedToken = localStorage.getItem('accessToken');
    const storedId = localStorage.getItem('userId');
    if (storedToken && storedId) {
      loginUser(storedToken, storedId);
    }
    setReady(true);
  }, [loginUser]);

  return {
    login,
    register,
    logout,
    token,
    userId,
    isAuthenticated,
    ready,
    loading,
    error,
    clearError,
  };
};
