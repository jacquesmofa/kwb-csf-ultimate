/**
 * Which content files appear in the two website editors, under which heading,
 * and friendly labels/help text for fields. Field TYPES are worked out
 * automatically by scripts/cms-config.mjs from the JSON itself.
 *
 * Adding content: create src/content/<...>.json (top level must be an object),
 * add an entry below, run "npm run cms:config", commit the two generated configs.
 */

/** This website (used in the Sveltia config). relay: false = sign in with an access token. */
export const SITE = {
  url: 'https://kwb-csf.com',
  repo: 'jacquesmofa/kwb-csf-ultimate',
  logo: 'https://kwb-csf.com/icon-192.png',
  relay: false,
};

/** Sections in Sveltia CMS (Pages CMS shows one flat list in the same order). */
export const GROUPS = [
  { name: 'updates', label: '1. Announcement' },
  { name: 'pages', label: '2. Pages (text and pictures, English and French)' },
  { name: 'settings', label: '3. Menu, footer and contact details' },
];

const P = (name, label, description) => ({ group: 'pages', name: `page-${name}`, label, file: `src/content/pages/${name}.json`, description });

export const ENTRIES = [
  { group: 'updates', name: 'announcement', label: 'Announcement (English and French)', file: 'src/content/announcement.json',
    description: 'The announcement shown at /announcement (News). Keep the English and French versions in step.' },
  P('home', 'Home page', 'Every text on the home page. Each text has an English and a French version.'),
  P('about', 'About us', 'Story, mission, vision, how we are organized, the founder, values.'),
  P('approach', 'Our approach', 'Guiding principles, the four stages, delivery methods.'),
  P('sectors', 'Sectors we serve', 'The six sectors. "services" lists the service pages linked from each sector (use the service "slug").'),
  P('services', 'Services (and each service page)', 'Each item is one service page at /services/<slug>. Do not change a slug once published.'),
  P('training', 'Training programs', 'The six programs shown on /training.'),
  P('policies', 'Policies & governance', 'The six policy areas and the six steps.'),
  P('gallery', 'Gallery', 'Photos: category must be awards, events or culture. Describe each photo in English and French.'),
  P('contact', 'Contact page', 'Texts of the contact page and form. Phone, email and addresses are under Contact details.'),
  P('news', 'News page (sharing title)', 'Title and description used by Google and social media for the announcement.'),
  { group: 'settings', name: 'ui', label: 'Menu, buttons and footer texts', file: 'src/content/ui.json' },
  { group: 'settings', name: 'site', label: 'Contact details, offices and social media', file: 'src/content/site.json',
    description: 'Used in the footer, the contact page and for Google.' },
];

export const FIELD_HINTS = {
  date: { label: 'Date' },
  en: { label: 'English' },
  fr: { label: 'Français (French)' },
  title: { label: 'Title' },
  byline: { label: 'Signed by (line under the title)' },
  greeting: { label: 'Greeting' },
  blocks: { label: 'Text blocks, in order', itemName: 'block' },
  type: { label: 'Kind of block', description: 'paragraph = plain text; section = heading + text; list = bullet points.' },
  heading: { label: 'Heading (for a section)' },
  text: { label: 'Text', type: 'text' },
  items: { label: 'Bullet points (for a list)', itemName: 'point' },
  name: { label: 'Name' },
  nameFr: { label: 'Name in French' },
  url: { label: 'Web address or picture' },
  email: { label: 'Email' },
  phone: { label: 'Phone (as shown)' },
  socials: { label: 'Social media links', itemName: 'network' },
  icon: { label: 'Icon name', description: 'Leave as it is unless adding a new network (Remix Icon name, e.g. ri-youtube-fill).' },
  site: { label: 'Whole site (defaults)' },
  pages: { label: 'Pages', itemName: 'page' },
  path: { label: 'Page address', description: 'For example /about. Do not change.' },
  description: { label: 'Description (120 to 160 characters)', type: 'text' },
  image: { label: 'Picture' },
  backgroundImage: { label: 'Background picture' },
  hero: { label: 'Top banner' },
  photos: { label: 'Photos', itemName: 'photo' },
  category: { label: 'Category (id)' },
  categories: { label: 'Category tabs', itemName: 'tab' },
  imageAlt: { label: 'What the picture shows (for screen readers)' },
  locale: { label: 'Main language code' },
  localeAlternate: { label: 'Second language code' },
};
