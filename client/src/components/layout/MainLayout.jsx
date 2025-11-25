import { Outlet, NavLink } from 'react-router-dom';
import styles from './MainLayout.module.scss';

const MainLayout = () => {
  const getNavLinkClass = ({ isActive }) => {
    return isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;
  };

  return (
    <div className={styles.dottedBackground}>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <NavLink to="/dashboard" className={getNavLinkClass}>
            HOME
          </NavLink>
          <NavLink to="/todo" className={getNavLinkClass}>
            TO DO
          </NavLink>
          <NavLink to="/pomodoro" className={getNavLinkClass}>
            POMODORO
          </NavLink>
          <NavLink to="/music" className={getNavLinkClass}>
            MUSIC
          </NavLink>
          <NavLink to="/profile" className={getNavLinkClass}>
            PROFILE
          </NavLink>
        </nav>
        <span className={styles.logo}>Zentry</span>
      </header>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
