import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Прокручивает страницу к якорю (#advantages, #compare и т.д.) или вверх при смене маршрута.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
