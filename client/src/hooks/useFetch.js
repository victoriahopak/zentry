import { useState, useCallback } from 'react';

const API_URL = 'http://localhost:3000'; // Адреса json-server

export const useFetch = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const request = useCallback(
    async (url, method = 'GET', body = null, headers = {}) => {
      setLoading(true);
      setError(null);

      try {
        // Отримуємо токен доступу з localStorage
        const token = localStorage.getItem('accessToken');

        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }

        if (body) {
          body = JSON.stringify(body);
          headers['Content-Type'] = 'application/json';
        }

        const response = await fetch(`${API_URL}${url}`, {
          method,
          body,
          headers,
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || typeof data === 'string' ? data : 'Помилка запиту'
          );
        }

        setLoading(false);
        return data;
      } catch (e) {
        setLoading(false);
        setError(e.message);
        throw e;
      }
    },
    []
  );

  const clearError = () => setError(null);

  return { loading, request, error, clearError };
};
