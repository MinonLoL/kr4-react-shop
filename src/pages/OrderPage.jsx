import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageOrderForm } from '../components/PageOrderForm';
import { useDocumentMeta } from '../utils/useDocumentMeta';

export function OrderPage() {
  useDocumentMeta({
    title: 'Оформление заявки — Compendium',
    description:
      'Оставьте заявку на сборник источников или консультацию в магазине Compendium.',
  });

  return (
    <>
      <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Заявка' }]} />
      <h1 className="page__title">Оформление заявки</h1>
      <div className="two-col">
        <section className="two-col__main" aria-label="Форма заявки">
          <PageOrderForm
            idPrefix="order"
            submitLabel="Отправить заявку"
            successMessage="Заявка успешно отправлена!"
          />
        </section>
        <aside className="note two-col__aside">
          <h2 className="note__title">Как это работает</h2>
          <ol className="note__list">
            <li>Заполните форму.</li>
            <li>Мы свяжемся с вами в течение часа.</li>
            <li>Подтвердим состав сборника и способ получения.</li>
          </ol>
        </aside>
      </div>
    </>
  );
}
