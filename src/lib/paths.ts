import type { Photo } from '../data/realizacje';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Adres wewnątrz strony, działający także pod podkatalogiem GitHub Pages. */
export const url = (path = '') => `${base}/${path.replace(/^\//, '')}`;

/** Atrybuty src/srcset dla zdjęcia z public/zdjecia. */
export const photoAttrs = (p: Photo, sizes = '100vw') => {
  const src = url(`zdjecia/${p.name}-800.webp`);
  const srcset = p.large
    ? `${src} 800w, ${url(`zdjecia/${p.name}-1400.webp`)} 1400w`
    : `${src} 800w`;
  return { src, srcset, sizes, alt: p.alt, width: p.width, height: p.height };
};
