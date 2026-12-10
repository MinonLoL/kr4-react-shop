import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResponsivePicture } from '../components/ResponsivePicture';
import {
  PRODUCT_DELIVERY,
  PRODUCT_FAQ,
  PRODUCT_FULL_SOURCES,
  PRODUCT_REVIEWS,
  PRODUCT_SPECS,
} from '../data/products';
import { useDocumentMeta } from '../utils/useDocumentMeta';

export function ProductPage() {
  useDocumentMeta({
    title: 'AI Engineering: базовый сборник — Compendium',
    description:
      'AI Engineering: базовый сборник источников на базе курса microsoft/AI-For-Beginners. Состав, характеристики, способы получения.',
  });

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Главная', to: '/' },
          { label: 'Каталог', to: '/catalog' },
          { label: 'Engineering', to: '/category' },
          { label: 'AI Engineering: базовый сборник' },
        ]}
      />

      <article className="product-page">
        <div className="product-page__media">
          <ResponsivePicture
            imageName="ai-engineering"
            alt="Обложка сборника «AI Engineering: базовый сборник»"
            pictureClassName="product-page__picture"
            imgClassName="product-page__image"
            sizes="(min-width: 900px) 45vw, 100vw"
            loading={undefined}
          />
        </div>
        <div className="product-page__info">
          <p className="badge badge--hit">Хит</p>
          <h1 className="product-page__title">AI Engineering: базовый сборник</h1>
          <p className="product-card__category">Engineering → AI Engineering</p>
          <p className="product-page__description">
            Кураторский сборник источников по инженерии искусственного интеллекта. Ядро — курс
            microsoft/AI-For-Beginners (24 урока), дополненный классическими учебниками и
            практическими руководствами. Подходит как первый шаг в профессию.
          </p>
          <p className="product-page__price">1 490 ₽</p>
          <div className="product-page__actions">
            <Link className="button button--primary" to="/order">
              Оставить заявку
            </Link>
            <Link className="button button--secondary" to="/catalog">
              Назад в каталог
            </Link>
            <Link className="button button--secondary" to="/category#compare">
              Сравнить сборники
            </Link>
          </div>
        </div>
      </article>

      <section className="section" id="contents">
        <h2 className="section__title">Состав сборника</h2>
        <ul className="sources-list">
          {PRODUCT_FULL_SOURCES.map((source) => (
            <li className="sources-list__item" key={source.text}>
              {source.text}
              {source.meta && (
                <>
                  {' '}
                  <span className="sources-list__meta">{source.meta}</span>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="section" id="specs">
        <h2 className="section__title">Характеристики</h2>
        <div className="table-wrap">
          <table className="spec-table spec-table--cards">
            <caption className="spec-table__caption">Характеристики сборника</caption>
            <thead>
              <tr className="spec-table__row">
                <th className="spec-table__head-cell" scope="col">
                  Параметр
                </th>
                <th className="spec-table__head-cell" scope="col">
                  Значение
                </th>
              </tr>
            </thead>
            <tbody>
              {PRODUCT_SPECS.map((spec) => (
                <tr className="spec-table__row" key={spec.label}>
                  <th className="spec-table__row-head" scope="row">
                    {spec.label}
                  </th>
                  <td className="spec-table__cell">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" id="delivery">
        <h2 className="section__title">Способы получения</h2>
        <div className="table-wrap">
          <table className="spec-table spec-table--cards">
            <caption className="spec-table__caption">Условия получения сборника</caption>
            <thead>
              <tr className="spec-table__row">
                <th className="spec-table__head-cell" scope="col">
                  Способ
                </th>
                <th className="spec-table__head-cell" scope="col">
                  Срок
                </th>
                <th className="spec-table__head-cell" scope="col">
                  Цена
                </th>
              </tr>
            </thead>
            <tbody>
              {PRODUCT_DELIVERY.map((row) => (
                <tr className="spec-table__row" key={row.method}>
                  <th className="spec-table__row-head" scope="row">
                    {row.method}
                  </th>
                  <td className="spec-table__cell" data-label="Срок">
                    {row.term}
                  </td>
                  <td className="spec-table__cell" data-label="Цена">
                    {row.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" id="reviews" aria-labelledby="reviews-title">
        <h2 className="section__title" id="reviews-title">
          Отзывы покупателей
        </h2>
        <p className="reviews__summary">
          <span
            className="rating rating--4-7"
            role="img"
            aria-label="Средняя оценка 4,7 из 5"
          >
            ★★★★★
          </span>
          <strong>4,7</strong> из 5 · 3 отзыва
        </p>
        <div className="reviews__list">
          {PRODUCT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className={`review-card${review.isTop ? ' review-card--top' : ''}`}
            >
              <header className="review-card__header">
                <p className="review-card__author">{review.author}</p>
                <span
                  className={`rating ${review.ratingClass}`}
                  role="img"
                  aria-label={`Оценка ${review.rating} из 5`}
                >
                  ★★★★★
                </span>
              </header>
              {review.label && <p className="review-card__label">{review.label}</p>}
              <p className="review-card__text">{review.text}</p>
              <footer className="review-card__footer">
                <time className="review-card__date" dateTime={review.date}>
                  {review.dateLabel}
                </time>
                <span className="review-card__verified">Покупка подтверждена</span>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="faq">
        <h2 className="section__title">Частые вопросы</h2>
        {PRODUCT_FAQ.map((faq) => (
          <details className="faq" key={faq.question}>
            <summary className="faq__question">{faq.question}</summary>
            <p className="faq__answer">{faq.answer}</p>
          </details>
        ))}
      </section>
    </>
  );
}
