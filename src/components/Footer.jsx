import { Link, NavLink } from 'react-router-dom';

const FOOTER_NAV = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/category', label: 'Engineering' },
  { to: '/product', label: 'Сборник' },
  { to: '/order', label: 'Заявка' },
  { to: '/contacts', label: 'Контакты' },
  { to: '/account', label: 'Кабинет' },
];

function ContactIcon({ children }) {
  return (
    <svg
      className="site-footer__icon"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link className="site-footer__logo" to="/">
              Compendium
            </Link>
            <p className="site-footer__desc">
              Кураторские сборники книг, статей и исследований по инженерным направлениям.
              Подбираем проверенные источники и оформляем в удобных форматах.
            </p>
            <p className="site-footer__desc">
              Электронная выдача — сразу на e-mail, печатная версия — 3–5 дней по всей
              России. Оплата картой, при получении или по счёту.
            </p>
          </div>

          <nav className="site-footer__nav" aria-label="Навигация в подвале">
            <h2 className="site-footer__heading">Навигация</h2>
            <ul className="site-footer__list">
              {FOOTER_NAV.map((item) => (
                <li className="site-footer__item" key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `site-footer__nav-link${isActive ? ' site-footer__nav-link--active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__contacts-col">
            <h2 className="site-footer__heading">Контакты</h2>
            <address className="site-footer__contacts">
              <div className="site-footer__contact-row">
                <ContactIcon>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </ContactIcon>
                <span>г. Москва, ул. Покровка, д. 28, стр. 2</span>
              </div>

              <div className="site-footer__contact-row">
                <ContactIcon>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </ContactIcon>
                <Link className="site-footer__contact-link" to="/contacts">
                  +7 (495) 742-81-36
                </Link>
              </div>

              <div className="site-footer__contact-row">
                <ContactIcon>
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </ContactIcon>
                <span>Пн–Пт 9:00–20:00, Сб–Вс 10:00–18:00</span>
              </div>

              <div className="site-footer__contact-row">
                <ContactIcon>
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </ContactIcon>
                <Link className="site-footer__contact-link" to="/contacts">
                  info@istok.example
                </Link>
              </div>

              <div className="site-footer__contact-row">
                <ContactIcon>
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </ContactIcon>
                <a
                  className="site-footer__contact-link"
                  href="https://t.me/compendium_shop"
                  target="_blank"
                  rel="noreferrer"
                >
                  Telegram · @compendium_shop
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            &copy; 2026 Compendium. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
