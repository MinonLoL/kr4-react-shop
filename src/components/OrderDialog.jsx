import { useEffect, useMemo, useRef } from 'react';
import { useAccount } from '../context/AccountContext';
import { useUi } from '../context/UiContext';
import { useAccessibleForm } from '../hooks/useAccessibleForm';

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  topic: '',
  comment: '',
  agreement: false,
};

export function OrderDialog() {
  const { orderDialogProduct, closeOrderDialog, showSuccess } = useUi();
  const { addOrder } = useAccount();
  const dialogRef = useRef(null);
  const initialValues = useMemo(() => INITIAL_VALUES, []);

  const { formRef, values, errors, handleFieldChange, handleSubmit, resetForm } =
    useAccessibleForm(initialValues, () => {
      addOrder({
        title: orderDialogProduct || 'Быстрая заявка',
        format: 'Электронная выдача на e-mail',
      });
      closeOrderDialog();
      showSuccess('Заявка успешно отправлена!');
    });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (orderDialogProduct !== null && !dialog.open) {
      dialog.showModal();
    } else if (orderDialogProduct === null && dialog.open) {
      dialog.close();
    }
  }, [orderDialogProduct]);

  const handleClose = () => {
    resetForm();
    closeOrderDialog();
  };

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      handleClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="order-dialog"
      id="order-dialog"
      aria-labelledby="order-dialog-title"
      onClose={handleClose}
      onClick={handleBackdropClick}
    >
      <h2 className="order-dialog__title" id="order-dialog-title">
        Быстрая заявка
      </h2>
      <form
        ref={formRef}
        className="order-form"
        id="order-dialog-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <input
          id="selected-product"
          name="selected-product"
          type="hidden"
          value={orderDialogProduct || ''}
        />
        <p
          className="order-form__selected"
          id="selected-product-label"
          hidden={!orderDialogProduct}
        >
          {orderDialogProduct ? `Выбран сборник: ${orderDialogProduct}` : ''}
        </p>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="dialog-order-name">
            Имя
          </label>
          <input
            className="order-form__input"
            id="dialog-order-name"
            name="name"
            type="text"
            placeholder="Введите ваше имя"
            minLength={2}
            autoComplete="given-name"
            required
            value={values.name}
            onChange={handleFieldChange}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby="dialog-order-name-error"
          />
          <small
            className="order-form__error"
            id="dialog-order-name-error"
            role="alert"
            hidden={!errors.name}
          >
            Введите имя (не короче 2 символов).
          </small>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="dialog-order-email">
            E-mail
          </label>
          <input
            className="order-form__input"
            id="dialog-order-email"
            name="email"
            type="email"
            placeholder="example@mail.ru"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleFieldChange}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby="dialog-order-email-error"
          />
          <small
            className="order-form__error"
            id="dialog-order-email-error"
            role="alert"
            hidden={!errors.email}
          >
            Введите корректный e-mail.
          </small>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="dialog-order-phone">
            Телефон
          </label>
          <input
            className="order-form__input"
            id="dialog-order-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="+7 (900) 000-00-00"
            pattern="^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$"
            required
            value={values.phone}
            onChange={handleFieldChange}
            aria-invalid={errors.phone ? 'true' : undefined}
            aria-describedby="dialog-order-phone-hint dialog-order-phone-error"
          />
          <small className="order-form__hint" id="dialog-order-phone-hint">
            Формат: +7 (900) 000-00-00
          </small>
          <small
            className="order-form__error"
            id="dialog-order-phone-error"
            role="alert"
            hidden={!errors.phone}
          >
            Введите телефон в формате +7 (900) 000-00-00.
          </small>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="dialog-order-topic">
            Тема заявки
          </label>
          <select
            className="order-form__select"
            id="dialog-order-topic"
            name="topic"
            required
            value={values.topic}
            onChange={handleFieldChange}
            aria-invalid={errors.topic ? 'true' : undefined}
            aria-describedby="dialog-order-topic-error"
          >
            <option value="">Выберите тему</option>
            <option value="product">Заказ сборника</option>
            <option value="consultation">Консультация</option>
            <option value="delivery">Получение и доставка</option>
          </select>
          <small
            className="order-form__error"
            id="dialog-order-topic-error"
            role="alert"
            hidden={!errors.topic}
          >
            Выберите тему заявки.
          </small>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="dialog-order-comment">
            Комментарий
          </label>
          <textarea
            className="order-form__textarea"
            id="dialog-order-comment"
            name="comment"
            rows={3}
            placeholder="Дополнительная информация"
            value={values.comment}
            onChange={handleFieldChange}
          />
        </div>

        <div className="order-form__field order-form__field--checkbox">
          <label className="order-form__label order-form__label--inline">
            <input
              id="dialog-order-agreement"
              name="agreement"
              type="checkbox"
              required
              checked={values.agreement}
              onChange={handleFieldChange}
              aria-invalid={errors.agreement ? 'true' : undefined}
              aria-describedby="dialog-order-agreement-error"
            />{' '}
            Я согласен на обработку данных
          </label>
          <small
            className="order-form__error"
            id="dialog-order-agreement-error"
            role="alert"
            hidden={!errors.agreement}
          >
            Подтвердите согласие на обработку данных.
          </small>
        </div>

        <div className="order-form__actions">
          <button
            className="button button--secondary"
            type="button"
            id="close-order-dialog"
            aria-label="Закрыть окно заявки"
            onClick={handleClose}
          >
            Закрыть
          </button>
          <button className="button button--primary" type="submit">
            Отправить заявку
          </button>
        </div>
      </form>
    </dialog>
  );
}
