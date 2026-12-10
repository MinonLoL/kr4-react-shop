import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { useUi } from '../context/UiContext';
import { COMPARISON_ROWS, products } from '../data/products';
import { useDocumentMeta } from '../utils/useDocumentMeta';

const ENGINEERING_PRODUCTS = [products[0], products[3], products[4]];

export function CategoryPage() {
  useDocumentMeta({
    title: 'Engineering — Compendium',
    description:
      'Раздел Engineering магазина Compendium: сборники по AI Engineering, ML Engineering и Generative AI, таблица сравнения.',
  });

  const { openOrderDialog } = useUi();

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
        Первая витрина магазина: подраздел AI Engineering и смежные сборники. Ниже — таблица
        сравнения.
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
              secondaryTo={idx === 0 ? '/product' : '/category#compare'}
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
                  <Link className="spec-table__link" to="/product">
                    AI Engineering
                  </Link>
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

      <aside className="note">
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
    </>
  );
}
