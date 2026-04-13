import { Link, useLocation } from 'react-router-dom'
import { useFavourites } from '../context/FavouritesContext'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { favourites } = useFavourites()
  const { pathname } = useLocation()

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        <span className={styles.logoIcon}>◈</span>
        CineSearch
      </Link>
      <div className={styles.links}>
        <Link to="/" className={`${styles.link} ${pathname === '/' ? styles.active : ''}`}>
          Search
        </Link>
        <Link to="/favourites" className={`${styles.link} ${pathname === '/favourites' ? styles.active : ''}`}>
          Favourites
          {favourites.length > 0 && (
            <span className={styles.badge}>{favourites.length}</span>
          )}
        </Link>
      </div>
    </nav>
  )
}
