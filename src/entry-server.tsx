/** Build-time only: renders one address to HTML for scripts/prerender.mjs. */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import Root from './Root';

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <Root />
      </StaticRouter>
    </StrictMode>,
  );
}

export { PAGES, NOT_FOUND_SEO, site, home } from './lib/content';
export { pick, localize } from './lib/i18n';
