import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { ResponsivePicture } from '../components/ResponsivePicture';
import { ADVANTAGES, product, products } from '../data/products';
import { createProductSummary, formatPrice, getProductStatus } from '../utils/productUtils';
import { useDocumentMeta } from '../utils/useDocumentMeta';

export function HomePage() {
  useDocumentMeta({
    title: 'Compendium — магазин тематических сборников источников',
    description:
      'Compendium: кураторские сборники книг, статей и исследований по инженерным темам. Первый раздел — Engineering → AI Engineering.',
  });

  const summary = createProductSummary(product);
  const popularProducts = products.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <p className="kicker">Магазин тематических сборников источников</p>
          <h1 className="hero__title">Знания по теме — в одном сборнике</h1>
          <p className="hero__text">
            Кураторские сборники книг, статей и исследований по инженерным направлениям.
            Первая витрина — раздел Engineering → AI Engineering на базе курса
            microsoft/AI-For-Beginners.
          </p>
          <div className="hero__actions">
            <Link className="button button--accent" to="/catalog">
              Перейти в каталог
            </Link>
            <Link className="button button--light" to="/category">
              Раздел Engineering
            </Link>
          </div>
        </div>
        <div className="hero__media">
          <ResponsivePicture
            imageName="hero"
            alt="Обложка магазина Compendium: кураторские сборники источников по инженерным темам"
            pictureClassName="hero__picture"
            imgClassName="hero__image"
            widths={[600, 800, 1200]}
            defaultWidth={800}
            width={1200}
            height={800}
            sizes="(min-width: 900px) 45vw, 100vw"
            loading={undefined}
            fetchPriority="high"
          />
        </div>
      </section>

      <p className="js-message" aria-live="polite">
        Сейчас в витрине: «{summary.title}» — {formatPrice(summary.finalPrice)} (
        {getProductStatus(product).toLowerCase()}, источников: {summary.sourcesCount})
      </p>

      <section className="section" id="advantages">
        <h2 className="section__title">Преимущества</h2>
        <ul className="advantages">
          {ADVANTAGES.map((adv) => (
            <li className="advantages__item" key={adv.title}>
              <h3 className="advantages__title">{adv.title}</h3>
              <p className="advantages__text">{adv.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" id="popular">
        <h2 className="section__title">Популярные сборники</h2>
        <div className="products-grid">
          {popularProducts.map((item, idx) => (
            <ProductCard
              key={item.id}
              item={item}
              actionMode="cart"
              linkCategory={idx === 0}
            />
          ))}
        </div>
        <p className="section__more">
          <Link className="button button--secondary" to="/catalog">
            Весь каталог
          </Link>
        </p>
      </section>

      <aside className="note">
        <h2 className="note__title">Акция месяца</h2>
        <p>
          При заказе от 3 000 ₽ — второй сборник со скидкой 20%. Условия — в разделе{' '}
          <Link to="/contacts">«Контакты»</Link>.
        </p>
      </aside>
    </>
  );
}
