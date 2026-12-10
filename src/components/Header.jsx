import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useTheme } from '../context/ThemeContext';
import { pluralize } from '../utils/productUtils';

const NAV_ITEMS = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/category', label: 'Engineering' },
  { to: '/order', label: 'Заявка' },
  { to: '/contacts', label: 'Контакты' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { cartCount, openCart } = useCart();
  const { favoritesCount } = useFavorites();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleFavoritesClick = () => {
    if (location.pathname === '/catalog') {
      document.dispatchEvent(new CustomEvent('show-favorites'));
    } else {
      navigate('/catalog?favorites=1');
    }
  };

  const cartAriaLabel = `В корзине ${cartCount} ${pluralize(cartCount, ['сборник', 'сборника', 'сборников'])}`;
  const favoritesAriaLabel = `В избранном ${favoritesCount} ${pluralize(favoritesCount, ['сборник', 'сборника', 'сборников'])}`;

  return (
    <header className="site-header site-header--js">
      <div className="site-header__inner">
        <Link className="site-header__logo" to="/">
          Compendium
        </Link>

        <nav
          className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
          aria-label="Основная навигация"
        >
          <ul className="site-nav__list" id="site-nav">
            {NAV_ITEMS.map((item) => (
              <li className="site-nav__item" key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `site-nav__link${isActive ? ' site-nav__link--active' : ''}`
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__controls">
          <button
            type="button"
            className="theme-toggle"
            aria-label="Переключить тему"
            aria-pressed={isDark}
            onClick={toggleTheme}
          >
            <svg
              className="theme-toggle__icon"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              hidden={!isDark}
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg
              className="theme-toggle__icon"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              hidden={isDark}
            >
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>

          <Link
            to="/account"
            className={`cart-button account-button${
              location.pathname === '/account' ? ' account-button--active' : ''
            }`}
            id="account-button"
            aria-label="Личный кабинет"
            title="Личный кабинет"
          >
            <svg
              className="account-button__icon"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </Link>

          <button
            type="button"
            className="cart-button"
            id="cart-button"
            aria-label={cartAriaLabel}
            onClick={openCart}
          >
            <svg
              className="cart-button__icon"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="cart-button__count" hidden={cartCount === 0}>
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            className="cart-button favorites-button"
            id="favorites-button"
            aria-label={favoritesAriaLabel}
            onClick={handleFavoritesClick}
          >
            <svg
              className="favorites-button__icon"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span className="cart-button__count" hidden={favoritesCount === 0}>
              {favoritesCount}
            </span>
          </button>

          <button
            className="nav-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="nav-toggle__bar" />
            <span className="nav-toggle__bar" />
            <span className="nav-toggle__bar" />
          </button>
        </div>
      </div>
    </header>
  );
}
