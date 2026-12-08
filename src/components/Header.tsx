import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLang, type Lang } from '../lib/i18n';
import { services, ui, site } from '../lib/content';
import Icon from './Icon';

/** EN | FR switch: always visible, on every page, on every screen size. Goes to the same page in the other language. */
export function LangSwitch({ dark = false, big = false }: { dark?: boolean; big?: boolean }) {
  const { lang, base } = useLang();
  const item = (l: Lang, label: string, full: string) => {
    const active = l === lang;
    return (
      <Link
        to={l === 'fr' ? (base === '/' ? '/fr' : `/fr${base}`) : base}
        hrefLang={l}
        lang={l}
        aria-current={active ? 'true' : undefined}
        aria-label={full}
        onClick={() => { try { localStorage.setItem('kwb-lang', l); } catch { /* private mode */ } }}
        className={`relative z-10 grid place-items-center rounded-full font-semibold tracking-wide transition-colors duration-300 ${big ? 'h-11 w-16 text-base' : 'h-8 w-11 text-[.8rem]'} ${
          active ? 'text-white' : dark ? 'text-white/75 hover:text-white' : 'text-ink/70 hover:text-ink'}`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {label}
      </Link>
    );
  };
  return (
    <div role="group" aria-label="Language / Langue"
      className={`relative inline-flex items-center rounded-full p-1 ${dark ? 'bg-white/10 ring-1 ring-white/25' : 'bg-white ring-1 ring-line shadow-sm'}`}>
      <span aria-hidden className={`absolute top-1 bottom-1 rounded-full bg-cobalt transition-transform duration-300 ease-[var(--ease-out-quint)] ${big ? 'w-16' : 'w-11'}`}
        style={{ transform: `translateX(${lang === 'fr' ? '100%' : '0'})` }} />
      {item('en', 'EN', 'English')}
      {item('fr', 'FR', 'Français')}
    </div>
  );
}

function Dropdown({ label, items, active }: { label: string; items: { to: string; label: string }[]; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const off = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', off); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', off); document.removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1 px-3 py-2 text-[.95rem] font-medium rounded-full transition-colors ${active ? 'text-cobalt-deep' : 'text-ink hover:text-cobalt-deep'}`}>
        {label}<Icon name="down" className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`absolute left-1/2 top-full -translate-x-1/2 pt-2 transition-all duration-200 ${open ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'}`}>
        <ul className="min-w-[19rem] rounded-2xl bg-white p-2 shadow-[0_24px_60px_-20px_rgb(11_29_49/.35)] ring-1 ring-line">
          {items.map((i) => (
            <li key={i.to}>
              <NavLink to={i.to} end className={({ isActive }) => `flex items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-[.93rem] transition-colors ${isActive ? 'bg-sky text-cobalt-deep' : 'hover:bg-parchment'}`}>
                {i.label}<Icon name="arrow" className="w-4 h-4 opacity-40" />
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Header() {
  const { t, to, base, lang } = useLang();
  const n = ui.nav;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hint, setHint] = useState(false);
  const { pathname } = useLocation();
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle('overflow-hidden', open);
  }, [open]);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty('--p', String(h > 0 ? Math.min(1, window.scrollY / h) : 0));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  // A French-speaking browser on an English page (first visit): offer French, never force it.
  useEffect(() => {
    try {
      if (lang === 'en' && !localStorage.getItem('kwb-lang') && /^fr\b/i.test(navigator.language)) setHint(true);
    } catch { /* ignore */ }
  }, [lang]);

  const aboutItems = [{ to: to('/about'), label: t(n.aboutUs) }, { to: to('/approach'), label: t(n.approach) }, { to: to('/sectors'), label: t(n.sectors) }];
  const serviceItems = [
    { to: to('/services'), label: t(n.allServices) },
    ...services.items.map((s) => ({ to: to(`/services/${s.slug}`), label: t(s.title) })),
    { to: to('/policies'), label: t(n.policies) },
  ];
  const simple = [
    { to: to('/training'), label: t(n.training) },
    { to: to('/gallery'), label: t(n.gallery) },
    { to: to('/announcement'), label: t(n.news) },
  ];
  const linkCls = ({ isActive }: { isActive: boolean }) => `px-3 py-2 text-[.95rem] font-medium rounded-full transition-colors ${isActive ? 'text-cobalt-deep' : 'text-ink hover:text-cobalt-deep'}`;

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">{t(n.skip)}</a>
      {hint && (
        <div className="bg-ink text-white text-sm" lang="fr">
          <div className="wrap flex items-center justify-between gap-3 py-2">
            <span className="flex items-center gap-2"><Icon name="globe" className="w-4 h-4" />Ce site est aussi en français.</span>
            <span className="flex items-center gap-3">
              <Link to={base === '/' ? '/fr' : `/fr${base}`} onClick={() => { try { localStorage.setItem('kwb-lang', 'fr'); } catch { /* */ } }} className="font-semibold underline underline-offset-4">Lire en français</Link>
              <button type="button" aria-label="Fermer" onClick={() => { setHint(false); try { localStorage.setItem('kwb-lang', 'en'); } catch { /* */ } }}><Icon name="close" className="w-4 h-4" /></button>
            </span>
          </div>
        </div>
      )}
      <header className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${scrolled ? 'bg-parchment/90 backdrop-blur-md shadow-[0_1px_0_var(--color-line)]' : 'bg-parchment'}`}>
        <div className="wrap flex h-[4.5rem] items-center gap-4 lg:h-20">
          <Link to={to('/')} className="shrink-0" aria-label={`${site.name} / ${site.nameFr}: ${t(n.home)}`}>
            <img src="/media/brand/kwb-logo.webp" alt="" width={360} height={146} className="h-11 w-auto lg:h-12" />
          </Link>
          <nav aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'} className="ml-auto hidden items-center gap-0.5 xl:flex">
            <Dropdown label={t(n.about)} items={aboutItems} active={['/about', '/approach', '/sectors'].includes(base)} />
            <Dropdown label={t(n.services)} items={serviceItems} active={base.startsWith('/services') || base === '/policies'} />
            {simple.map((s) => <NavLink key={s.to} to={s.to} className={linkCls}>{s.label}</NavLink>)}
          </nav>
          <div className="ml-auto flex items-center gap-3 xl:ml-4">
            <LangSwitch />
            <Link to={to('/contact')} className="btn btn-ember hidden !py-3 text-sm sm:inline-flex">{t(n.contact)}</Link>
            <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white xl:hidden">
              <Icon name="menu" /><span className="sr-only">{t(n.menu)}</span>
            </button>
          </div>
        </div>
        <div ref={bar} aria-hidden className="progress h-[3px] bg-gradient-to-r from-cobalt via-cobalt to-ember" />
      </header>

      {/* Mobile menu */}
      <div id="mobile-menu" role="dialog" aria-modal="true" aria-label={t(n.menu)} hidden={!open}
        className="on-dark fixed inset-0 z-[60] overflow-y-auto bg-ink text-white xl:hidden">
        <div className="wrap flex h-[4.5rem] items-center justify-between">
          <img src="/media/brand/kwb-logo-white.webp" alt="" width={360} height={146} className="h-10 w-auto" />
          <button type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10">
            <Icon name="close" /><span className="sr-only">{t(n.close)}</span>
          </button>
        </div>
        <div className="wrap pb-12">
          <div className="mb-8 flex items-center justify-between rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
            <span className="text-sm text-white/70">Language · Langue</span>
            <LangSwitch dark big />
          </div>
          <ul className="space-y-1 text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
            {[{ to: to('/'), label: t(n.home) }, ...aboutItems, { to: to('/services'), label: t(n.services) }, { to: to('/policies'), label: t(n.policies) }, ...simple, { to: to('/contact'), label: t(n.contact) }].map((i) => (
              <li key={i.to}><NavLink to={i.to} end className={({ isActive }) => `block py-2 ${isActive ? 'text-[#9cc8ec]' : ''}`}>{i.label}</NavLink></li>
            ))}
          </ul>
          <p className="mt-8 text-xs uppercase tracking-[.16em] text-white/50">{t(n.services)}</p>
          <ul className="mt-3 grid gap-2 text-white/85 sm:grid-cols-2">
            {services.items.map((s) => <li key={s.slug}><Link to={to(`/services/${s.slug}`)} className="hover:text-white">{t(s.title)}</Link></li>)}
          </ul>
          <a href={`tel:${site.phoneLink}`} className="btn btn-ember mt-10"><Icon name="phone" />{site.phone}</a>
        </div>
      </div>
    </>
  );
}
