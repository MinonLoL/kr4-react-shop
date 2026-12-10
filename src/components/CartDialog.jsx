import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { calculateFinalPrice, formatPrice } from '../utils/productUtils';

export function CartDialog() {
  const { cartItems, cartTotal, removeFromCart, isCartOpen, closeCart } = useCart();
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isCartOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isCartOpen && dialog.open) {
      dialog.close();
    }
  }, [isCartOpen]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      closeCart();
    }
  };

  const isEmpty = cartItems.length === 0;

  return (
    <dialog
      ref={dialogRef}
      className="order-dialog cart-dialog"
      id="cart-dialog"
      aria-labelledby="cart-dialog-title"
      onClose={closeCart}
      onClick={handleBackdropClick}
    >
      <h2 className="order-dialog__title" id="cart-dialog-title">
        Корзина
      </h2>

      <p className="cart-dialog__empty" hidden={!isEmpty}>
        Корзина пуста.
      </p>

      <ul className="cart-dialog__list" hidden={isEmpty}>
        {cartItems.map((entry) => {
          const item = products.find((product) => product.id === entry.id);
          if (!item) return null;
          const unitPrice = calculateFinalPrice(item.price, item.discountPercent);
          return (
            <li className="cart-dialog__item" key={item.id}>
              <div className="cart-dialog__item-info">
                <span className="cart-dialog__item-title">{item.title}</span>
                <span className="cart-dialog__item-meta">
                  {entry.qty} × {formatPrice(unitPrice)}
                </span>
              </div>
              <div className="cart-dialog__item-side">
                <span className="cart-dialog__item-sum">
                  {formatPrice(unitPrice * entry.qty)}
                </span>
                <button
                  type="button"
                  className="button button--secondary button--small cart-dialog__remove"
                  onClick={() => removeFromCart(item.id)}
                >
                  Удалить
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="cart-dialog__total" hidden={isEmpty}>
        Итого: {formatPrice(cartTotal)}
      </p>

      <div className="cart-dialog__actions">
        <button
          type="button"
          className="button button--secondary"
          id="close-cart-dialog"
          aria-label="Закрыть корзину"
          onClick={closeCart}
        >
          Закрыть
        </button>
        <Link
          className="button button--primary"
          to="/order"
          hidden={isEmpty}
          onClick={closeCart}
        >
          Оформить заявку
        </Link>
      </div>
    </dialog>
  );
}
