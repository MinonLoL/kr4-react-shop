import { useMemo } from 'react';
import { useAccount } from '../context/AccountContext';
import { useUi } from '../context/UiContext';
import { useAccessibleForm } from '../hooks/useAccessibleForm';

const TOPIC_LABELS = {
  'ai-engineering': 'AI Engineering: базовый сборник',
  'generative-ai': 'Generative AI: сборник',
  'ml-engineering': 'ML Engineering: практический сборник',
  consultation: 'Консультация',
};

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  topic: '',
  comment: '',
  agreement: false,
};

export function PageOrderForm({ idPrefix, submitLabel, successMessage }) {
  const { showSuccess } = useUi();
  const { addOrder } = useAccount();
  const initialValues = useMemo(() => INITIAL_VALUES, []);

  const { formRef, values, errors, handleFieldChange, handleSubmit, resetForm } =
    useAccessibleForm(initialValues, (submittedValues) => {
      if (idPrefix === 'order') {
        addOrder({
          title: TOPIC_LABELS[submittedValues.topic] || 'Заявка на сборник',
          format: 'Заявка с сайта',
        });
      }
      showSuccess(successMessage);
    });

  return (
    <form
      ref={formRef}
      className="order-form order-form--page"
      id={`${idPrefix}-form`}
      noValidate
      onSubmit={handleSubmit}
      onReset={resetForm}
    >
      <div className="order-form__grid">
        <div className="order-form__field">
          <label className="order-form__label" htmlFor={`${idPrefix}-name`}>
            Имя
          </label>
          <input
            className="order-form__input"
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            autoComplete="name"
            minLength={2}
            required
            value={values.name}
            onChange={handleFieldChange}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={`${idPrefix}-name-error`}
          />
          <small
            className="order-form__error"
            id={`${idPrefix}-name-error`}
            role="alert"
            hidden={!errors.name}
          >
            Введите имя (не короче 2 символов).
          </small>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor={`${idPrefix}-email`}>
            E-mail
          </label>
          <input
            className="order-form__input"
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleFieldChange}
            aria-invalid={errors.email ? 'true' : undefined}
            aria-describedby={`${idPrefix}-email-error`}
          />
          <small
            className="order-form__error"
            id={`${idPrefix}-email-error`}
            role="alert"
            hidden={!errors.email}
          >
            Введите корректный e-mail.
          </small>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor={`${idPrefix}-phone`}>
            Телефон
          </label>
          <input
            className="order-form__input"
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            placeholder="+7 (900) 000-00-00"
            required
            value={values.phone}
            onChange={handleFieldChange}
            aria-invalid={errors.phone ? 'true' : undefined}
            aria-describedby={`${idPrefix}-phone-error`}
          />
          <small
            className="order-form__error"
            id={`${idPrefix}-phone-error`}
            role="alert"
            hidden={!errors.phone}
          >
            Введите телефон.
          </small>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor={`${idPrefix}-topic`}>
            Тема / сборник
          </label>
          <select
            className="order-form__select"
            id={`${idPrefix}-topic`}
            name="topic"
            required
            value={values.topic}
            onChange={handleFieldChange}
            aria-invalid={errors.topic ? 'true' : undefined}
            aria-describedby={`${idPrefix}-topic-error`}
          >
            <option value="">Выберите сборник или тему</option>
            <option value="ai-engineering">AI Engineering: базовый сборник</option>
            <option value="generative-ai">Generative AI: сборник</option>
            <option value="ml-engineering">ML Engineering: практический сборник</option>
            <option value="consultation">Консультация</option>
          </select>
          <small
            className="order-form__error"
            id={`${idPrefix}-topic-error`}
            role="alert"
            hidden={!errors.topic}
          >
            Выберите сборник или тему.
          </small>
        </div>
      </div>

      <div className="order-form__field">
        <label className="order-form__label" htmlFor={`${idPrefix}-comment`}>
          Комментарий
        </label>
        <textarea
          className="order-form__textarea"
          id={`${idPrefix}-comment`}
          name="comment"
          rows={4}
          value={values.comment}
          onChange={handleFieldChange}
        />
      </div>

      <div className="order-form__field order-form__field--checkbox">
        <label className="order-form__label order-form__label--inline">
          <input
            id={`${idPrefix}-agreement`}
            name="agreement"
            type="checkbox"
            required
            checked={values.agreement}
            onChange={handleFieldChange}
            aria-invalid={errors.agreement ? 'true' : undefined}
            aria-describedby={`${idPrefix}-agreement-error`}
          />{' '}
          Я согласен на обработку персональных данных
        </label>
        <small
          className="order-form__error"
          id={`${idPrefix}-agreement-error`}
          role="alert"
          hidden={!errors.agreement}
        >
          Подтвердите согласие на обработку данных.
        </small>
      </div>

      <div className="order-form__actions order-form__actions--start">
        <button className="button button--primary" type="submit">
          {submitLabel}
        </button>
        <button className="button button--secondary" type="reset">
          Очистить
        </button>
      </div>
    </form>
  );
}
