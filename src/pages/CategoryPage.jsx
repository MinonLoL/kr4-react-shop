import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { ResponsivePicture } from '../components/ResponsivePicture';
import { useCart } from '../context/CartContext';
import { useUi } from '../context/UiContext';
import {
  COMPARISON_ROWS,
  PRODUCT_DELIVERY,
  PRODUCT_FAQ,
  PRODUCT_FULL_SOURCES,
  PRODUCT_REVIEWS,
  PRODUCT_SPECS,
  products,
} from '../data/products';
import { useDocumentMeta } from '../utils/useDocumentMeta';

const ENGINEERING_PRODUCTS = [products[0], products[3], products[4]];

export function CategoryPage() {
  useDocumentMeta({
    title: 'Engineering и сборник AI Engineering — Compendium',
    description:
      'Раздел Engineering магазина Compendium: сборники по AI Engineering, ML Engineering и Generative AI, таблица сравнения, состав, характеристики и отзывы.',
  });

  const { openOrderDialog } = useUi();
  const { isInCart, addToCart } = useCart();
  const featuredInCart = isInCart(products[0].id);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Главная', to: '/' },
          { label: 'Каталог', to: '/catalog' },
          { label: 'Engineering' },
        ]}
      />
      <h1 className="page__title">Раздел Engineering</h1>
      <p className="page__lead">
        Подраздел AI Engineering и смежные сборники: сравнение, подробный состав флагманского
        издания, характеристики и отзывы.
      </p>

      <section className="section" aria-labelledby="category-models">
        <h2 className="section__title" id="category-models">
          Сборники раздела
        </h2>
        <div className="products-grid">
          {ENGINEERING_PRODUCTS.map((item, idx) => (
            <ProductCard
              key={item.id}
              item={item}
              actionMode="order"
              secondaryTo={idx === 0 ? '#featured-product' : '#compare'}
              secondaryLabel={idx === 0 ? 'Подробнее' : 'Сравнить'}
            />
          ))}
        </div>
      </section>

      <section className="section" id="compare" aria-labelledby="compare-title">
        <h2 className="section__title" id="compare-title">
          Сравнение сборников
        </h2>
        <div
          className="table-wrap"
          role="region"
          aria-labelledby="compare-title"
          tabIndex={0}
        >
          <table className="spec-table spec-table--compare">
            <caption className="spec-table__caption">
              Сравнение сборников раздела Engineering. Лучшие значения в строке отмечены
            </caption>
            <thead>
              <tr className="spec-table__row">
                <th className="spec-table__head-cell" scope="col">
                  Параметр
                </th>
                <th className="spec-table__head-cell" scope="col">
                  <a className="spec-table__link" href="#featured-product">
                    AI Engineering
                  </a>
                </th>
                <th className="spec-table__head-cell" scope="col">
                  Generative AI
                </th>
                <th className="spec-table__head-cell" scope="col">
                  ML Engineering
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr className="spec-table__row" key={row.param}>
                  <th
                    className="spec-table__row-head spec-table__row-head--compact spec-table__row-head--sticky"
                    scope="row"
                  >
                    {row.param}
                  </th>
                  {row.cells.map((cell, cellIdx) => (
                    <td
                      key={`${row.param}-${cellIdx}`}
                      className={`spec-table__cell${cell.best ? ' spec-table__cell--best' : ''}`}
                    >
                      {cell.value}
                      {cell.tag && (
                        <>
                          {' '}
                          <span className="spec-table__tag">{cell.tag}</span>
                        </>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="spec-table__row">
                <th
                  className="spec-table__row-head spec-table__row-head--compact spec-table__row-head--sticky"
                  scope="row"
                >
                  Заказ
                </th>
                {ENGINEERING_PRODUCTS.map((item) => (
                  <td className="spec-table__cell" key={item.id}>
                    <button
                      className="button button--primary button--small"
                      type="button"
                      data-product={item.title}
                      onClick={() => openOrderDialog(item.title)}
                    >
                      Заказать
                    </button>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      <aside className="note section">
        <h2 className="note__title">Как выбрать сборник</h2>
        <ul className="note__list">
          <li>
            Начинаете с нуля — берите «AI Engineering: базовый сборник»: он построен на
            вводном курсе microsoft/AI-For-Beginners и не требует подготовки.
          </li>
          <li>
            Интересуют LLM и генеративные приложения — «Generative AI: сборник» с практикой
            по промптингу и RAG.
          </li>
          <li>
            Нужны классические модели и продакшн — «ML Engineering: практический сборник» с
            упором на вывод моделей в эксплуатацию.
          </li>
        </ul>
      </aside>

      <section className="section" id="featured-product" aria-labelledby="featured-title">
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
            <h2 className="product-page__title" id="featured-title">
              AI Engineering: базовый сборник
            </h2>
            <p className="product-card__category">Engineering → AI Engineering</p>
            <p className="product-page__description">
              Кураторский сборник источников по инженерии искусственного интеллекта. Ядро — курс
              microsoft/AI-For-Beginners (24 урока), дополненный классическими учебниками и
              практическими руководствами. Подходит как первый шаг в профессию.
            </p>
            <p className="product-page__price">1 490 ₽</p>
            <div className="product-page__actions">
              <button
                className={`button button--primary${featuredInCart ? ' button--in-cart' : ''}`}
                type="button"
                onClick={() => addToCart(products[0].id)}
              >
                {featuredInCart ? 'В корзине' : 'В корзину'}
              </button>
              <Link className="button button--secondary" to="/order">
                Оставить заявку
              </Link>
              <Link className="button button--secondary" to="/catalog">
                Назад в каталог
              </Link>
            </div>
          </div>
        </article>
      </section>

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
