import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

import SearchBar from './SearchBar';
import UserMenu from './UserMenu';
import CartButton from './CartButton';

import { useOverlay } from '../../context/OverlayContext';
import useLockBodyScroll from '../../hooks/useLockBodyScroll';

import './Header.css';

function Header() {
  const { activeOverlay, closeOverlay, toggleOverlay } = useOverlay();
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const isMobileMenuOpen = activeOverlay === 'menu';
  const isHome = location.pathname === '/';

  useLockBodyScroll(isMobileMenuOpen);

  useEffect(() => {
    function handleScroll() {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 100);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`header ${isHome ? 'home' : ''} ${isScrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'mobile-open' : ''}`}
      >
        <div className="header-container">
          <h1 className="logo">
            <Link
              to="/"
              onClick={() => {
                closeOverlay();
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth'
                });
              }}
            >
              OZZY
            </Link>
          </h1>

          <nav className={`nav ${isMobileMenuOpen ? 'active' : ''}`}>
            <ul className="nav-list">
              <li>
                <Link to="/#drops" onClick={closeOverlay}>
                  drops
                </Link>
              </li>
              <li>
                <Link to="/outerwear" onClick={closeOverlay}>
                  outerwear
                </Link>
              </li>
              <li>
                <Link to="/footwear" onClick={closeOverlay}>
                  footwear
                </Link>
              </li>
              <li>
                <Link to="/accessories" onClick={closeOverlay}>
                  accessories
                </Link>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <SearchBar />
            <UserMenu />
            <CartButton />
          </div>

          <button
            className={`menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => toggleOverlay('menu')}
            aria-label="Abrir menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>
    </>
  );
}

export default Header;