import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { useAccount } from '../context/AccountContext';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useUi } from '../context/UiContext';
import { products } from '../data/products';
import { formatPrice } from '../utils/productUtils';
import { useDocumentMeta } from '../utils/useDocumentMeta';

export function AccountPage() {
  useDocumentMeta({
    title: 'Личный кабинет — Compendium',
    description:
      'Личный кабинет покупателя Compendium: профиль, история заказов и избранные сборники.',
  });

  const { profile, updateProfile, orders } = useAccount();
  const { cartCount, cartTotal, openCart } = useCart();
  const { favoriteIds } = useFavorites();
  const { showSuccess } = useUi();

  const [formState, setFormState] = useState(profile);

  useEffect(() => {
    setFormState(profile);
  }, [profile]);

  const favoriteProducts = products.filter((item) => favoriteIds.includes(item.id));

  const handleProfileChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleProfileSubmit = (event) => {
    event.preventDefault();
    updateProfile(formState);
    showSuccess('Данные профиля сохранены!');
  };

  return (
    <>
      <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Личный кабинет' }]} />
      <h1 className="page__title">Личный кабинет</h1>

      <section className="section" aria-label="Сводка аккаунта">
        <div className="account-stats">
          <div className="account-stat">
            <span className="account-stat__label">Заказы и заявки</span>
            <strong className="account-stat__value">{orders.length}</strong>
          </div>
          <div className="account-stat">
            <span className="account-stat__label">В избранном</span>
            <strong className="account-stat__value">{favoriteProducts.length}</strong>
            <Link className="account-stat__link" to="/catalog?favorites=1">
              Открыть в каталоге
            </Link>
          </div>
          <div className="account-stat">
            <span className="account-stat__label">В корзине</span>
            <strong className="account-stat__value">
              {cartCount > 0 ? `${cartCount} · ${formatPrice(cartTotal)}` : '0'}
            </strong>
            <button
              type="button"
              className="account-stat__action"
              onClick={openCart}
            >
              Открыть корзину
            </button>
          </div>
        </div>
      </section>

      <div className="two-col">
        <section className="two-col__main" aria-labelledby="orders-heading">
          <h2 className="section__title" id="orders-heading">
            Мои заказы и заявки
          </h2>
          {orders.length === 0 ? (
            <p className="catalog-empty">
              У вас пока нет оформленных заявок.{' '}
              <Link to="/catalog">Перейти в каталог</Link>.
            </p>
          ) : (
            <div className="account-orders">
              {orders.map((order) => (
                <article className="account-order" key={order.id}>
                  <div className="account-order__top">
                    <span className="account-order__id">№ {order.id}</span>
                    <span className="badge">{order.status}</span>
                  </div>
                  <h3 className="account-order__title">{order.title}</h3>
                  <p className="account-order__meta">
                    <time dateTime={order.date}>{order.dateLabel}</time> · {order.format}
                    {typeof order.total === 'number' && ` · ${formatPrice(order.total)}`}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="two-col__aside" aria-labelledby="profile-heading">
          <h2 className="section__title" id="profile-heading">
            Профиль
          </h2>
          <form className="order-form" onSubmit={handleProfileSubmit}>
            <div className="order-form__field">
              <label className="order-form__label" htmlFor="profile-name">
                Имя
              </label>
              <input
                className="order-form__input"
                id="profile-name"
                name="name"
                type="text"
                required
                minLength={2}
                value={formState.name}
                onChange={handleProfileChange}
              />
            </div>

            <div className="order-form__field">
              <label className="order-form__label" htmlFor="profile-email">
                E-mail
              </label>
              <input
                className="order-form__input"
                id="profile-email"
                name="email"
                type="email"
                required
                value={formState.email}
                onChange={handleProfileChange}
              />
            </div>

            <div className="order-form__field">
              <label className="order-form__label" htmlFor="profile-phone">
                Телефон
              </label>
              <input
                className="order-form__input"
                id="profile-phone"
                name="phone"
                type="tel"
                value={formState.phone}
                onChange={handleProfileChange}
              />
            </div>

            <div className="order-form__field">
              <label className="order-form__label" htmlFor="profile-format">
                Предпочитаемый формат
              </label>
              <select
                className="order-form__select"
                id="profile-format"
                name="preferredFormat"
                value={formState.preferredFormat}
                onChange={handleProfileChange}
              >
                <option value="PDF + EPUB + веб">PDF + EPUB + веб</option>
                <option value="PDF">PDF</option>
                <option value="EPUB">EPUB</option>
                <option value="Печатная версия">Печатная версия</option>
              </select>
            </div>

            <div className="order-form__actions order-form__actions--start">
              <button className="button button--primary" type="submit">
                Сохранить профиль
              </button>
            </div>
          </form>
        </section>
      </div>

      <section className="section account-favorites" aria-labelledby="favorites-heading">
        <h2 className="section__title" id="favorites-heading">
          Избранные сборники
        </h2>
        {favoriteProducts.length === 0 ? (
          <p className="catalog-empty">
            Список избранного пуст. Отмечайте сборники сердечком в{' '}
            <Link to="/catalog">каталоге</Link>.
          </p>
        ) : (
          <div className="products-grid">
            {favoriteProducts.map((item) => (
              <ProductCard key={item.id} item={item} actionMode="cart" />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
