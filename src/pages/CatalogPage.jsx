import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { useFavorites } from '../context/FavoritesContext';
import { CATEGORY_FILTERS, products } from '../data/products';
import { applyCatalogFilters, formatPrice, pluralize } from '../utils/productUtils';
import { useDocumentMeta } from '../utils/useDocumentMeta';

const MIN_PRICE = Math.min(...products.map((item) => item.price));
const MAX_PRICE = Math.max(...products.map((item) => item.price));

export function CatalogPage() {
  useDocumentMeta({
    title: 'Каталог — Compendium',
    description:
      'Каталог тематических сборников источников Compendium: AI Engineering, Data Science, Web Development, IoT, системный дизайн, кибербезопасность.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const { isFavorite } = useFavorites();
  const searchInputRef = useRef(null);

  const [query, setQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [sort, setSort] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(
    () => searchParams.get('favorites') === '1'
  );

  useEffect(() => {
    if (searchParams.get('favorites') === '1') {
      setOnlyFavorites(true);
    }
  }, [searchParams]);

  useEffect(() => {
    const handleShowFavorites = () => setOnlyFavorites(true);
    document.addEventListener('show-favorites', handleShowFavorites);
    return () => document.removeEventListener('show-favorites', handleShowFavorites);
  }, []);

  const handleCategoryToggle = (value) => {
    setCategories((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleFavoritesToggle = (checked) => {
    setOnlyFavorites(checked);
    if (!checked && searchParams.get('favorites') === '1') {
      const next = new URLSearchParams(searchParams);
      next.delete('favorites');
      setSearchParams(next, { replace: true });
    }
  };

  const handleReset = () => {
    setQuery('');
    setCategories([]);
    setMaxPrice(MAX_PRICE);
    setSort('');
    setOnlyFavorites(false);
    if (searchParams.get('favorites')) {
      const next = new URLSearchParams(searchParams);
      next.delete('favorites');
      setSearchParams(next, { replace: true });
    }
    searchInputRef.current?.focus();
  };

  const filteredProducts = useMemo(
    () =>
      applyCatalogFilters(
        products,
        { query, categories, maxPrice, sort, onlyFavorites },
        isFavorite
      ),
    [query, categories, maxPrice, sort, onlyFavorites, isFavorite]
  );

  return (
    <>
      <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Каталог' }]} />
      <h1 className="page__title">Каталог сборников</h1>
      <p className="page__lead">
        Подборка:{' '}
        <Link to="/category">раздел Engineering — сборники по AI Engineering и таблица сравнения</Link>.
      </p>

      <div className="catalog-layout">
        <aside className="catalog-filters" aria-label="Фильтры каталога">
          <h2 className="catalog-filters__title">Фильтры</h2>
          <form
            className="catalog-filters__form"
            id="catalog-filters"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="catalog-filters__group" role="search">
              <label className="catalog-filters__legend" htmlFor="catalog-search">
                Поиск
              </label>
              <input
                ref={searchInputRef}
                className="catalog-filters__input"
                id="catalog-search"
                name="search"
                type="search"
                placeholder="Название или источник"
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>

            <fieldset className="catalog-filters__group">
              <legend className="catalog-filters__legend">Тематика</legend>
              <ul className="catalog-filters__list">
                {CATEGORY_FILTERS.map((cat) => (
                  <li className="catalog-filters__item" key={cat.value}>
                    <label className="catalog-filters__label">
                      <input
                        type="checkbox"
                        name="category"
                        value={cat.value}
                        checked={categories.includes(cat.value)}
                        onChange={() => handleCategoryToggle(cat.value)}
                      />{' '}
                      {cat.label}
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>

            <fieldset className="catalog-filters__group">
              <div className="catalog-filters__range-head">
                <label className="catalog-filters__legend" htmlFor="catalog-price">
                  Цена
                </label>
                <output className="catalog-filters__range-value" htmlFor="catalog-price">
                  до {formatPrice(maxPrice)}
                </output>
              </div>
              <input
                className="catalog-filters__range"
                id="catalog-price"
                name="maxPrice"
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={10}
                value={maxPrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
              />
              <div className="catalog-filters__range-bounds" aria-hidden="true">
                <span>{formatPrice(MIN_PRICE)}</span>
                <span>{formatPrice(MAX_PRICE)}</span>
              </div>
            </fieldset>

            <fieldset className="catalog-filters__group">
              <legend className="catalog-filters__legend">Избранное</legend>
              <label className="catalog-filters__label">
                <input
                  type="checkbox"
                  id="filter-favorites"
                  name="favorites"
                  value="1"
                  checked={onlyFavorites}
                  onChange={(event) => handleFavoritesToggle(event.target.checked)}
                />{' '}
                Только избранное
              </label>
            </fieldset>

            <fieldset className="catalog-filters__group">
              <legend className="catalog-filters__legend">Сортировка</legend>
              <select
                className="catalog-filters__select"
                id="catalog-sort"
                name="sort"
                aria-label="Сортировка списка сборников"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="">По умолчанию</option>
                <option value="price-asc">Цена: сначала дешевле</option>
                <option value="price-desc">Цена: сначала дороже</option>
                <option value="rating-desc">По рейтингу</option>
                <option value="title-asc">По названию (А–Я)</option>
              </select>
            </fieldset>

            <button
              className="button button--secondary"
              type="button"
              id="filters-reset"
              onClick={handleReset}
            >
              Сбросить
            </button>
          </form>
        </aside>

        <section className="catalog-products" aria-label="Список сборников">
          <p className="catalog-count" id="catalog-count" role="status">
            Найдено: {filteredProducts.length}{' '}
            {pluralize(filteredProducts.length, ['сборник', 'сборника', 'сборников'])}
          </p>

          <div className="products-grid" id="products-grid">
            {filteredProducts.map((item) => (
              <ProductCard key={item.id} item={item} actionMode="cart" />
            ))}
          </div>

          <p
            className="catalog-empty"
            id="catalog-empty"
            aria-live="polite"
            hidden={filteredProducts.length > 0}
          >
            Ничего не найдено. Попробуйте изменить запрос или сбросить фильтры.
          </p>
        </section>
      </div>
    </>
  );
}
