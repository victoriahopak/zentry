import { Outlet, NavLink } from 'react-router-dom';
import styles from './ProfileLayout.module.scss';

const ProfileLayout = () => {
  const getNavLinkClass = ({ isActive }) => {
    return isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;
  };

  return (
    <div className={styles.profileContent}>
      <aside className={styles.sidebar}>
        <nav className={styles.nav}>
          <NavLink to="/profile" end className={getNavLinkClass}>
            Progress
          </NavLink>
          <NavLink to="/profile/edit" className={getNavLinkClass}>
            Edit profile
          </NavLink>
          <NavLink to="/profile/account" className={getNavLinkClass}>
            Account management
          </NavLink>
          <NavLink to="/profile/settings" className={getNavLinkClass}>
            Settings
          </NavLink>
        </nav>
      </aside>

      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
};

export default ProfileLayout;
