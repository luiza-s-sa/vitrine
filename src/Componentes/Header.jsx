import { Link, NavLink } from 'react-router';
import Search from '../assets/search.svg?react';
import Shuffle from '../assets/shuffle.svg?react';
import styles from './Header.module.css';

const Header = () => {
  function linkAtivo({ isActive }) {
    return isActive ? `${styles.links} ${styles.ativo}` : styles.links;
  }

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        <p className={styles.logoTitle}>Vitrine</p>
        <p className={styles.logoSubtitle}>Acervo Aberto</p>
      </Link>
      <nav className={styles.nav}>
        <NavLink to="/" className={linkAtivo} end>
          Início
        </NavLink>
        <NavLink to="/explorar" className={linkAtivo}>
          Explorar
        </NavLink>
        <NavLink to="/favoritos" className={linkAtivo}>
          Favoritos
        </NavLink>
        <button className={styles.search}>
          <Search
            aria-hidden="true"
            aria-label="Pesquisar"
            className={styles.icone}
          />
        </button>
        <button className={styles.shuffle}>
          <Shuffle aria-hidden="true" className={styles.icone} /> Surpreenda-me
        </button>
      </nav>
    </header>
  );
};

export default Header;
