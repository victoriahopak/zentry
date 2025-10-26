import { Outlet, Link } from 'react-router-dom';

const ProfileLayout = () => {
    return (
        <div style={{ display: 'flex', gap: '2rem' }}>
            <aside style={{ width: '200px', borderRight: '1px solid #ccc', padding: '1rem' }}>
                <h2>Profile Menu</h2>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    <li><Link to="/profile">Progress</Link></li>
                    <li><Link to="/profile/edit">Edit Profile</Link></li>
                    <li><Link to="/profile/account">Account</Link></li>
                    <li><Link to="/profile/settings">Settings</Link></li>
                </ul>
            </aside>
            <section style={{ flex: 1, padding: '1rem' }}>
                {/* Outlet для вкладених сторінок профілю */}
                <Outlet />
            </section>
        </div>
    );
};

export default ProfileLayout;
