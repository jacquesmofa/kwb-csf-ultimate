import site from '../content/site.json';
import ui from '../content/ui.json';
import home from '../content/pages/home.json';
import about from '../content/pages/about.json';
import approach from '../content/pages/approach.json';
import sectors from '../content/pages/sectors.json';
import services from '../content/pages/services.json';
import training from '../content/pages/training.json';
import policies from '../content/pages/policies.json';
import gallery from '../content/pages/gallery.json';
import contact from '../content/pages/contact.json';
import news from '../content/pages/news.json';
import announcement from '../content/announcement.json';
import type { Text } from './i18n';

export { site, ui, home, about, approach, sectors, services, training, policies, gallery, contact, news, announcement };

export type Seo = { title: Text; description: Text; image?: string };

/** Every page of the site (English address) and its SEO. Used by the router, the head and the prerender. */
export const PAGES: { path: string; seo: Seo }[] = [
  { path: '/', seo: home.seo },
  { path: '/about', seo: about.seo },
  { path: '/approach', seo: approach.seo },
  { path: '/sectors', seo: sectors.seo },
  { path: '/services', seo: services.seo },
  ...services.items.map((s) => ({
    path: `/services/${s.slug}`,
    seo: {
      title: { en: `${s.title.en} | Knowledge Without Borders`, fr: `${s.title.fr} | Connaissance Sans Frontières` },
      description: { en: `${s.short.en} ${s.intro.en}`.slice(0, 157).replace(/\s+\S*$/, '') + '…', fr: `${s.short.fr} ${s.intro.fr}`.slice(0, 157).replace(/\s+\S*$/, '') + '…' },
      image: s.image,
    },
  })),
  { path: '/training', seo: training.seo },
  { path: '/policies', seo: policies.seo },
  { path: '/gallery', seo: gallery.seo },
  { path: '/announcement', seo: news.seo },
  { path: '/contact', seo: contact.seo },
];

export const NOT_FOUND_SEO: Seo = {
  title: { en: 'Page not found | Knowledge Without Borders', fr: 'Page introuvable | Connaissance Sans Frontières' },
  description: ui.common.notFoundText,
};

export const seoFor = (base: string): Seo => PAGES.find((p) => p.path === base)?.seo ?? NOT_FOUND_SEO;
