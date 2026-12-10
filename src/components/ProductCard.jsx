import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useUi } from '../context/UiContext';
import { BADGE_CARD_CLASS, BADGE_CLASS, CATEGORY_LABELS } from '../data/products';
import { formatPrice } from '../utils/productUtils';
import { ResponsivePicture } from './ResponsivePicture';

export function ProductCard({
  item,
  actionMode = 'cart',
  secondaryTo = '/category#featured-product',
  secondaryLabel = 'Подробнее',
  linkCategory = true,
  showFavorite = true,
}) {
  const { isInCart, addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { openOrderDialog } = useUi();

  const cardMod = item.badge && BADGE_CARD_CLASS[item.badge] ? ` ${BADGE_CARD_CLASS[item.badge]}` : '';
  const inCart = isInCart(item.id);
  const favorite = isFavorite(item.id);
  const categoryLabel = CATEGORY_LABELS[item.category] || item.category;

  return (
    <article className={`product-card${cardMod}`}>
      {item.badge && (
        <span className={`badge ${BADGE_CLASS[item.badge]} product-card__badge`}>
          {item.badge}
        </span>
      )}

      {showFavorite && (
        <button
          type="button"
          className="favorite-button"
          data-favorite-id={item.id}
          aria-pressed={favorite}
          aria-label={favorite ? 'Удалить из избранного' : 'Добавить в избранное'}
          onClick={() => toggleFavorite(item.id)}
        >
          <svg
            className="favorite-button__icon"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      )}

      <ResponsivePicture
        imageName={item.image}
        alt={`Обложка сборника «${item.title}»`}
      />

      <p className="product-card__category">
        {linkCategory ? (
          <Link className="product-card__category-link" to="/category">
            {categoryLabel}
          </Link>
        ) : (
          categoryLabel
        )}
      </p>

      <h3 className="product-card__title">{item.title}</h3>
      <p className="product-card__description">{item.description}</p>

      <ul className="product-card__sources">
        {item.sources.map((source) => (
          <li key={source}>{source}</li>
        ))}
      </ul>

      <p className="product-card__price">{formatPrice(item.price)}</p>

      <div className="product-card__actions">
        <Link className="button button--secondary" to={secondaryTo}>
          {secondaryLabel}
        </Link>
        {actionMode === 'cart' ? (
          <button
            className={`button button--primary product-card__button${inCart ? ' button--in-cart' : ''}`}
            type="button"
            data-cart-id={item.id}
            onClick={() => addToCart(item.id)}
          >
            {inCart ? 'В корзине' : 'В корзину'}
          </button>
        ) : (
          <button
            className="button button--primary product-card__button"
            type="button"
            data-product={item.title}
            onClick={() => openOrderDialog(item.title)}
          >
            Заказать
          </button>
        )}
      </div>
    </article>
  );
}
