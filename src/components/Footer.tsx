import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { services, site, ui } from '../lib/content';
import Icon from './Icon';
import { LangSwitch } from './Header';

export default function Footer() {
  const { t, to, lang } = useLang();
  const n = ui.nav;
  const f = ui.footer;
  const explore = [
    { to: '/about', label: n.aboutUs }, { to: '/approach', label: n.approach }, { to: '/sectors', label: n.sectors },
    { to: '/training', label: n.training }, { to: '/policies', label: n.policies }, { to: '/gallery', label: n.gallery },
    { to: '/announcement', label: n.news }, { to: '/contact', label: n.contact },
  ];
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="perfs" style={{ ['--perf' as string]: 'var(--color-parchment)' }} aria-hidden />
      <div className="wrap grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <img src="/media/brand/kwb-logo-white.webp" alt={`${site.name} / ${site.nameFr}`} width={360} height={146} loading="lazy" className="h-14 w-auto" />
          <p className="mt-6 max-w-sm text-[.95rem] text-white/75">{t(f.tagline)}</p>
          <div className="mt-6"><LangSwitch dark /></div>
        </div>
        <div className="lg:col-span-2">
          <h2 className="text-sm font-semibold uppercase tracking-[.16em] text-white/50">{t(f.explore)}</h2>
          <ul className="mt-4 space-y-2 text-[.95rem]">
            {explore.map((e) => <li key={e.to}><Link to={to(e.to)} className="text-white/85 hover:text-white">{t(e.label)}</Link></li>)}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-[.16em] text-white/50">{t(f.services)}</h2>
          <ul className="mt-4 space-y-2 text-[.95rem]">
            {services.items.map((s) => <li key={s.slug}><Link to={to(`/services/${s.slug}`)} className="text-white/85 hover:text-white">{t(s.title)}</Link></li>)}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-[.16em] text-white/50">{t(f.reach)}</h2>
          <ul className="mt-4 space-y-3 text-[.95rem]">
            <li><a href={`tel:${site.phoneLink}`} className="flex gap-3 hover:text-white"><Icon name="phone" className="mt-0.5 w-5 h-5 shrink-0 text-[#9cc8ec]" />{lang === 'fr' ? '437 875-8045' : site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-white"><Icon name="mail" className="mt-0.5 w-5 h-5 shrink-0 text-[#9cc8ec]" />{site.email}</a></li>
            {site.offices.map((o) => (
              <li key={o.postal} className="flex gap-3 text-white/85"><Icon name="pin" className="mt-0.5 w-5 h-5 shrink-0 text-[#9cc8ec]" />
                <span>{o.name && <>{o.name}<br /></>}{t(o.street)}<br />{o.city} ({o.region}) {o.postal}</span></li>
            ))}
            <li className="flex gap-3 text-white/85"><Icon name="clock" className="mt-0.5 w-5 h-5 shrink-0 text-[#9cc8ec]" />{t(f.hours)}</li>
          </ul>
          <ul className="mt-6 flex gap-2">
            {site.socials.map((s) => (
              <li key={s.name}><a href={s.url} target="_blank" rel="noopener" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-cobalt" aria-label={s.name}><Icon name={s.name} className="w-4 h-4" /></a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-white/55 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name} / {site.nameFr}. {t(f.rights)}</p>
          <p>Etobicoke · Toronto · Ontario · Canada</p>
        </div>
      </div>
    </footer>
  );
}
