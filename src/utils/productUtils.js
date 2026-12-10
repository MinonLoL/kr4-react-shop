/**
 * Форматирует цену в вид «1 490 ₽».
 */
export const formatPrice = (price) => `${price.toLocaleString('ru-RU')} ₽`;

/**
 * Рассчитывает размер скидки в рублях.
 */
export const calculateDiscount = (price, discountPercent) =>
  Math.round((price * discountPercent) / 100);

/**
 * Рассчитывает итоговую цену с учётом скидки.
 */
export const calculateFinalPrice = (price, discountPercent) =>
  price - calculateDiscount(price, discountPercent);

/**
 * Возвращает статус товара (наличие и скидка).
 */
export const getProductStatus = (item) => {
  if (!item.isAvailable) return 'Нет в наличии';
  if (item.discountPercent > 0) return `Скидка ${item.discountPercent}%`;
  return 'В наличии';
};

/**
 * Формирует сводку по товару с вычисленными полями.
 */
export const createProductSummary = (item) => ({
  title: item.title,
  category: item.category,
  finalPrice: calculateFinalPrice(item.price, item.discountPercent),
  rating: item.rating,
  isTopRated: item.rating >= 4.5,
  status: getProductStatus(item),
  sourcesCount: item.sources.length,
});

/**
 * Склонение числительных: pluralize(3, ['сборник', 'сборника', 'сборников']).
 */
export const pluralize = (count, forms) => {
  const mod100 = count % 100;
  const mod10 = count % 10;
  if (mod100 >= 11 && mod100 <= 14) return forms[2];
  if (mod10 === 1) return forms[0];
  if (mod10 >= 2 && mod10 <= 4) return forms[1];
  return forms[2];
};

const SORTERS = {
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'rating-desc': (a, b) => b.rating - a.rating,
  'title-asc': (a, b) => a.title.localeCompare(b.title, 'ru'),
};

/**
 * Фильтрация и сортировка каталога сборников без мутации исходного массива.
 */
export const applyCatalogFilters = (items, state, isFavoriteFn) => {
  const query = state.query.trim().toLowerCase();
  const filtered = items.filter((item) => {
    const matchesQuery =
      query === '' ||
      item.title.toLowerCase().includes(query) ||
      item.sources.some((source) => source.toLowerCase().includes(query));
    const subcategory = item.category.split('/').pop();
    const matchesCategory =
      state.categories.length === 0 || state.categories.includes(subcategory);
    const matchesPrice =
      typeof state.maxPrice !== 'number' || item.price <= state.maxPrice;
    const matchesFavorites = !state.onlyFavorites || isFavoriteFn(item.id);
    return matchesQuery && matchesCategory && matchesPrice && matchesFavorites;
  });

  const sorter = SORTERS[state.sort];
  return sorter ? [...filtered].sort(sorter) : filtered;
};
