import { CartDialog } from './CartDialog';
import { Footer } from './Footer';
import { Header } from './Header';
import { OrderDialog } from './OrderDialog';
import { ScrollManager } from './ScrollManager';
import { SuccessToast } from './SuccessToast';
import { ToTop } from './ToTop';

export function Layout({ children }) {
  return (
    <>
      <ScrollManager />
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <Header />
      <main className="page" id="main">
        {children}
      </main>
      <Footer />
      <ToTop />
      <CartDialog />
      <OrderDialog />
      <SuccessToast />
    </>
  );
}
