import { Outlet, Link } from 'react-router-dom';

const MainLayout = () => {
    return (
        <div>
            <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', background: '#eee' }}>
                <Link to="/dashboard">Home</Link>
                <Link to="/todo">To Do</Link>
                <Link to="/pomodoro">Pomodoro</Link>
                <Link to="/music">Music</Link>
                <Link to="/profile">Profile</Link>
            </nav>
            <hr />
            <main>
                {}
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;
