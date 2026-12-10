import { useEffect } from 'react';

/**
 * Обновляет title и мета-описание страницы при переходе между маршрутами.
 */
export function useDocumentMeta({ title, description }) {
  useEffect(() => {
    document.title = title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && description) {
      descMeta.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && description) {
      ogDesc.setAttribute('content', description);
    }
  }, [title, description]);
}
