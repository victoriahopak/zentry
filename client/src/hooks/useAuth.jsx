import React, { createContext, useContext, useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDaf8Zu2j7HkOQX_mndbu-9pjSUmtUYO-U',
  authDomain: 'zentry-app-e2561.firebaseapp.com',
  projectId: 'zentry-app-e2561',
  storageBucket: 'zentry-app-e2561.firebasestorage.app',
  messagingSenderId: '107791529318',
  appId: '1:107791529318:web:f3cf1663b792be334684a7',
  measurementId: 'G-9P7MHSLJB8',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export const AuthContext = createContext({
  currentUser: null,
  loading: true,
});

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div
        style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          backgroundColor: '#22272B',
        }}
      >
        Завантаження...
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ currentUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth повинен використовуватися всередині AuthProvider');
  }

  const { currentUser, loading: authLoading } = context;
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const register = async (email, password, username) => {
    setLoading(true);
    setError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        username: username,
        email: email,
        photoURL: '',
        createdAt: new Date().toISOString(),
      });

      return { success: true };
    } catch (err) {
      console.error(err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { success: true };
    } catch (err) {
      console.error(err);
      setError('Невірний email або пароль');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
    }
  };

  return {
    currentUser,
    isAuthenticated: !!currentUser,
    ready: !authLoading,
    register,
    login,
    logout,
    loading,
    error,
    clearError: () => setError(null),
    userId: currentUser?.uid,
  };
};

export default AuthProvider;
