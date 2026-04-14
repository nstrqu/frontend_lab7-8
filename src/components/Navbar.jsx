import { NavLink } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { favorites } = useFavorites();

  return (
    <nav className={styles.nav}>
      <div className={styles.brand}>🏭 Склад</div>
      <div className={styles.links}>
        <NavLink to="/gallery" className={({ isActive }) => isActive ? styles.active : ''}>
          Галерея
        </NavLink>
        <NavLink to="/favorites" className={({ isActive }) => isActive ? styles.active : ''}>
          Улюблені {favorites.length > 0 && <span className={styles.badge}>{favorites.length}</span>}
        </NavLink>
        <NavLink to="/admin" className={({ isActive }) => isActive ? styles.active : ''}>
          Адмін
        </NavLink>
      </div>
    </nav>
  );
}
