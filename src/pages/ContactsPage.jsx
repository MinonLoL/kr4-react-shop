import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageOrderForm } from '../components/PageOrderForm';
import { useDocumentMeta } from '../utils/useDocumentMeta';

export function ContactsPage() {
  useDocumentMeta({
    title: 'Контакты — Compendium',
    description:
      'Адрес, телефон и форма обратной связи магазина тематических сборников источников Compendium.',
  });

  return (
    <>
      <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Контакты' }]} />
      <h1 className="page__title">Контакты</h1>
      <div className="two-col">
        <section className="two-col__main">
          <h2 className="section__title">Свяжитесь с нами</h2>
          <address className="contact-list">
            <p className="contact-list__item">
              <strong>Адрес:</strong> г. Москва, ул. Покровка, д. 28, стр. 2
            </p>
            <p className="contact-list__item">
              <strong>Телефон:</strong>{' '}
              <a className="site-footer__link" href="tel:+74957428136">
                +7 (495) 742-81-36
              </a>
            </p>
            <p className="contact-list__item">
              <strong>E-mail:</strong>{' '}
              <a className="site-footer__link" href="mailto:info@istok.example">
                info@istok.example
              </a>
            </p>
            <p className="contact-list__item">
              <strong>Часы работы:</strong> пн–пт 9:00–20:00, сб–вс 10:00–18:00
            </p>
          </address>

          <div className="contact-map">
            <iframe
              className="contact-map__frame"
              title="Карта проезда — Яндекс Карты"
              src="https://yandex.ru/map-widget/v1/?ll=37.648735%2C55.760420&z=16&pt=37.648735%2C55.760420%2Cpm2rdm"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </section>

        <section className="two-col__aside" aria-label="Обратная связь">
          <h2 className="section__title">Обратная связь</h2>
          <PageOrderForm
            idPrefix="fb"
            submitLabel="Отправить сообщение"
            successMessage="Сообщение успешно отправлено!"
          />
        </section>
      </div>
    </>
  );
}
