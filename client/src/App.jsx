import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import TodoPage from './pages/TodoPage';
import PomodoroPage from './pages/PomodoroPage';
import MusicPage from './pages/MusicPage';
import NotFoundPage from './pages/NotFoundPage';

import MainLayout from './components/layout/MainLayout';
import ProfileLayout from './components/layout/ProfileLayout';

import Progress from './pages/profile/Progress';
import EditProfile from './pages/profile/EditProfile';
import AccountManagement from './pages/profile/AccountManagement';
import Settings from './pages/profile/Settings';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<MainLayout />}>
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="todo" element={<TodoPage />} />
        <Route path="pomodoro" element={<PomodoroPage />} />
        <Route path="music" element={<MusicPage />} />

        <Route path="profile" element={<ProfileLayout />}>
          <Route index element={<Progress />} />
          <Route path="edit" element={<EditProfile />} />
          <Route path="account" element={<AccountManagement />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
