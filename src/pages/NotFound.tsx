import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { services, ui } from '../lib/content';
import Icon from '../components/Icon';

export default function NotFound() {
  const { t, to } = useLang();
  const c = ui.common;
  return (
    <section className="wrap py-24 lg:py-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-5 text-4xl font-bold sm:text-6xl">{t(c.notFoundTitle)}</h1>
      <p className="mt-5 max-w-xl text-lg text-muted">{t(c.notFoundText)}</p>
      <Link to={to('/')} className="btn btn-ember mt-8">{t(c.backHome)}<Icon name="arrow" className="w-4 h-4" /></Link>
      <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {services.items.map((s) => <li key={s.slug}><Link to={to(`/services/${s.slug}`)} className="block rounded-2xl bg-white p-5 font-semibold ring-1 ring-line hover:ring-ink">{t(s.title)}</Link></li>)}
      </ul>
    </section>
  );
}
