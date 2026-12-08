import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang, type Text } from '../lib/i18n';
import { site, ui, seoFor } from '../lib/content';
import Photo from './Photo';
import Icon from './Icon';

/** Fades sections in as they scroll into view (once). */
export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.documentElement.classList.add('js');
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);
}

/** Keeps the tab title, description and language right when moving between pages in the browser. */
export function HeadSync() {
  const { lang, base, t } = useLang();
  const { pathname } = useLocation();
  useEffect(() => {
    const seo = seoFor(base);
    document.documentElement.lang = lang === 'fr' ? 'fr-CA' : 'en-CA';
    document.title = t(seo.title);
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(seo.description));
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    try { localStorage.setItem('kwb-lang-last', lang); } catch { /* */ }
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/** Page title in this language, with the other language as a quiet echo underneath. */
export function Title({ text, as: As = 'h1', className = '', echoClass = '' }: { text: Text; as?: 'h1' | 'h2'; className?: string; echoClass?: string }) {
  const { t, o, other } = useLang();
  return (
    <>
      <As className={className}>{t(text)}</As>
      <p className={`echo mt-3 ${echoClass}`} lang={other} data-lang={other.toUpperCase()}>{o(text)}</p>
    </>
  );
}

/** Top of inner pages: eyebrow, bilingual title, lead and an image framed like a film frame. */
export function PageHero({ hero }: { hero: { eyebrow: Text; title: Text; lead: Text; image?: string; imageAlt?: Text } }) {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden">
      <div className="wrap grid items-end gap-10 pb-14 pt-10 lg:grid-cols-12 lg:pb-20 lg:pt-16">
        <div className={hero.image ? 'lg:col-span-7' : 'lg:col-span-9'}>
          <p className="eyebrow">{t(hero.eyebrow)}</p>
          <Title text={hero.title} className="mt-5 text-[2.35rem] font-bold sm:text-5xl lg:text-[3.6rem]" echoClass="text-lg sm:text-xl" />
          <p className="mt-6 max-w-2xl text-lg text-muted">{t(hero.lead)}</p>
        </div>
        {hero.image && (
          <div className="lg:col-span-5">
            <div className="film overflow-hidden rounded-[1.75rem] bg-ink py-[14px] shadow-[0_30px_60px_-30px_rgb(11_29_49/.5)]">
              <Photo src={hero.image} alt={t(hero.imageAlt)} priority sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/** Closing invitation used at the bottom of most pages. */
export function ContactBand({ title, text }: { title: Text; text: Text }) {
  const { t, to, lang } = useLang();
  return (
    <section className="wrap py-20">
      <div className="grid gap-8 rounded-[2rem] bg-cobalt p-8 text-white sm:p-12 lg:grid-cols-12 lg:items-center on-dark">
        <div className="lg:col-span-7">
          <h2 className="text-3xl font-bold sm:text-4xl">{t(title)}</h2>
          <p className="mt-4 max-w-xl text-white/85">{t(text)}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <Link to={to('/contact')} className="btn bg-white text-ink hover:bg-parchment">{t(ui.common.book)}<Icon name="arrow" className="w-4 h-4" /></Link>
          <a href={`tel:${site.phoneLink}`} className="btn btn-ghost text-white"><Icon name="phone" className="w-4 h-4" />{lang === 'fr' ? '437 875-8045' : site.phone}</a>
        </div>
      </div>
    </section>
  );
}

/** Horizontal, swipeable row with arrow buttons on larger screens. */
export function SwipeRow({ children, label, itemWidth = 'min(82vw, 22rem)' }: { children: React.ReactNode; label: string; itemWidth?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLang();
  const go = (dir: number) => { const el = ref.current; if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' }); };
  // Drag with the mouse (touch already swipes natively)
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let down = false, x = 0, left = 0, moved = false;
    const d = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x = e.clientX; left = el.scrollLeft; el.style.scrollSnapType = 'none'; };
    const m = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - x; if (Math.abs(dx) > 4) moved = true; el.scrollLeft = left - dx; };
    const u = () => { if (!down) return; down = false; el.style.scrollSnapType = ''; };
    const c = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    el.addEventListener('pointerdown', d); window.addEventListener('pointermove', m); window.addEventListener('pointerup', u); el.addEventListener('click', c, true);
    return () => { el.removeEventListener('pointerdown', d); window.removeEventListener('pointermove', m); window.removeEventListener('pointerup', u); el.removeEventListener('click', c, true); };
  }, []);
  return (
    <div className="relative">
      <div ref={ref} className="snap-row cursor-grab active:cursor-grabbing" style={{ gridAutoColumns: itemWidth }} role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm text-muted md:invisible">← {t(ui.common.swipe)} →</p>
        <div className="hidden gap-2 md:flex">
          <button type="button" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-line bg-white hover:bg-ink hover:text-white" aria-label="←"><Icon name="left" /></button>
          <button type="button" onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-line bg-white hover:bg-ink hover:text-white" aria-label="→"><Icon name="right" /></button>
        </div>
      </div>
    </div>
  );
}
