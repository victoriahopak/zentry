import { Routes, Route } from 'react-router-dom';

import MainLayout from './components/layout/MainLayout';
import ProfileLayout from './components/layout/ProfileLayout';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import TodoPage from './pages/ToDoPage';
import PomodoroPage from './pages/PomodoroPage';
import MusicPage from './pages/MusicPage';

import Progress from './pages/profile/Progress';
import EditProfile from './pages/profile/EditProfile';
import AccountManagement from './pages/profile/AccountManagement';
import Settings from './pages/profile/Settings';

function App() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route path="/" element={<MainLayout />}>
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
        </Routes>
    );
}

export default App;
