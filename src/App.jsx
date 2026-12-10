import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AccountProvider } from './context/AccountContext';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { ThemeProvider } from './context/ThemeContext';
import { UiProvider } from './context/UiContext';
import { product } from './data/products';
import { AccountPage } from './pages/AccountPage';
import { CatalogPage } from './pages/CatalogPage';
import { CategoryPage } from './pages/CategoryPage';
import { ContactsPage } from './pages/ContactsPage';
import { HomePage } from './pages/HomePage';
import { OrderPage } from './pages/OrderPage';
import {
  calculateDiscount,
  calculateFinalPrice,
  createProductSummary,
  formatPrice,
  getProductStatus,
} from './utils/productUtils';

export function App() {
  useEffect(() => {
    console.log('Объект сборника:', product);
    console.table(product);
    console.log('Цена:', formatPrice(product.price));
    console.log(
      'Скидка:',
      formatPrice(calculateDiscount(product.price, product.discountPercent))
    );
    console.log(
      'Итоговая цена:',
      formatPrice(calculateFinalPrice(product.price, product.discountPercent))
    );
    console.log('Статус:', getProductStatus(product));
    console.log('Сводка:', createProductSummary(product));
    console.table(createProductSummary(product));
  }, []);

  return (
    <ThemeProvider>
      <AccountProvider>
        <CartProvider>
          <FavoritesProvider>
            <UiProvider>
              <BrowserRouter basename={import.meta.env.BASE_URL}>
                <Layout>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/catalog" element={<CatalogPage />} />
                    <Route path="/category" element={<CategoryPage />} />
                    <Route
                      path="/product"
                      element={<Navigate to="/category#featured-product" replace />}
                    />
                    <Route path="/order" element={<OrderPage />} />
                    <Route path="/contacts" element={<ContactsPage />} />
                    <Route path="/account" element={<AccountPage />} />

                    <Route path="/index.html" element={<Navigate to="/" replace />} />
                    <Route path="/catalog.html" element={<Navigate to="/catalog" replace />} />
                    <Route path="/category.html" element={<Navigate to="/category" replace />} />
                    <Route
                      path="/product.html"
                      element={<Navigate to="/category#featured-product" replace />}
                    />
                    <Route path="/order.html" element={<Navigate to="/order" replace />} />
                    <Route path="/contacts.html" element={<Navigate to="/contacts" replace />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Layout>
              </BrowserRouter>
            </UiProvider>
          </FavoritesProvider>
        </CartProvider>
      </AccountProvider>
    </ThemeProvider>
  );
}

export default App;
