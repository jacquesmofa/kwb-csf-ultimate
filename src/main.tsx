import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
// Brand fonts, served from this site (no Google Fonts request), latin only, weights in use.
import '@fontsource/sora/latin-300.css';
import '@fontsource/sora/latin-600.css';
import '@fontsource/sora/latin-700.css';
import '@fontsource/public-sans/latin-400.css';
import '@fontsource/public-sans/latin-500.css';
import '@fontsource/public-sans/latin-600.css';
import './index.css';
import App from './App';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
// Every page is prerendered to HTML at build time; React takes over that HTML
// when it was made for this address (the 404 page is drawn fresh).
const path = window.location.pathname.replace(/\/+$/, '') || '/';
if (root.hasChildNodes() && root.dataset.path === path) hydrateRoot(root, app);
else {
  root.replaceChildren();
  createRoot(root).render(app);
}
