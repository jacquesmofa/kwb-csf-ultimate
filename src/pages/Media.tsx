import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { gallery, announcement, news, home, ui } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import Lightbox from '../components/Lightbox';
import { ContactBand, PageHero } from '../components/Bits';

export function Gallery() {
  const { t } = useLang();
  const g = gallery;
  const [cat, setCat] = useState('all');
  const [view, setView] = useState<number | null>(null);
  const shown = useMemo(() => g.photos.filter((p) => cat === 'all' || p.category === cat).map((p) => ({ src: p.src, alt: t(p.alt) })), [cat, t, g.photos]);
  const tabs = [{ id: 'all', label: ui.common.all }, ...g.categories];
  return (
    <>
      <PageHero hero={g.hero} />
      <section className="bg-white py-14 lg:py-20">
        <div className="wrap">
          <div role="tablist" className="snap-row mb-8" style={{ gridAutoColumns: 'max-content' }}>
            {tabs.map((c) => (
              <button key={c.id} role="tab" type="button" aria-selected={cat === c.id} onClick={() => setCat(c.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${cat === c.id ? 'bg-ink text-white' : 'bg-parchment ring-1 ring-line hover:ring-ink'}`}
                style={{ fontFamily: 'var(--font-display)' }}>
                {t(c.label)} <span className="ml-1 opacity-60">{c.id === 'all' ? g.photos.length : g.photos.filter((p) => p.category === c.id).length}</span>
              </button>
            ))}
          </div>
          <ul className="columns-gallery">
            {shown.map((s, i) => (
              <li key={s.src} className="mb-3 break-inside-avoid md:mb-4">
                <button type="button" onClick={() => setView(i)} className="group relative block w-full overflow-hidden rounded-2xl bg-sand text-left">
                  <Photo src={s.src} alt={s.alt} sizes="(min-width:1200px) 24vw, (min-width:768px) 32vw, 50vw" className="w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-3 pt-10 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{s.alt}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {view !== null && <Lightbox shots={shown} index={view} onIndex={setView} onClose={() => setView(null)} />}
      <ContactBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}

type Block = { type: string; text?: string; heading?: string; items?: string[] };

export function News() {
  const { lang, t, to, other } = useLang();
  const a = (announcement as unknown as Record<string, { title: string; byline: string; greeting: string; blocks: Block[] }>)[lang];
  const alt = (announcement as unknown as Record<string, { title: string }>)[other];
  const date = new Date(`${announcement.date}T12:00:00`).toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
  return (
    <>
      <article>
        <header className="wrap max-w-4xl pb-10 pt-12 lg:pt-16">
          <p className="eyebrow">{t(news.eyebrow)} · <time dateTime={announcement.date}>{date}</time></p>
          <h1 className="mt-5 text-[2.3rem] font-bold sm:text-5xl">{a.title}</h1>
          <p className="echo mt-3 text-lg sm:text-xl" lang={other} data-lang={other.toUpperCase()}>{alt.title}</p>
          <p className="mt-6 text-muted">{a.byline}</p>
        </header>
        <div className="wrap max-w-4xl">
          <div className="film overflow-hidden rounded-[1.75rem] bg-ink py-[14px]">
            <Photo src="/media/photos/s-community-workshop.webp" alt={lang === 'fr' ? 'Une animatrice anime une séance de travail avec des participants' : 'A facilitator leading a working session with participants'} priority sizes="(min-width:1024px) 56rem, 100vw" className="aspect-[2/1] w-full object-cover" />
          </div>
        </div>
        <div className="wrap max-w-3xl py-14 text-lg leading-relaxed">
          <p className="font-semibold">{a.greeting}</p>
          {a.blocks.map((b, i) => {
            if (b.type === 'list') return <ul key={i} className="mt-6 space-y-3">{b.items?.map((x, j) => <li key={j} className="flex gap-3"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-ember" />{x}</li>)}</ul>;
            if (b.type === 'section') return <section key={i} className="mt-10"><h2 className="text-2xl font-bold">{b.heading}</h2>{b.text && <p className="mt-3 text-ink/85">{b.text}</p>}</section>;
            return <p key={i} className="mt-6 text-ink/85">{b.text}</p>;
          })}
          <div className="mt-12 flex flex-wrap gap-3">
            <Link to={to('/contact')} className="btn btn-ember">{t(ui.common.book)}<Icon name="arrow" className="w-4 h-4" /></Link>
            <Link to={to('/services')} className="btn btn-ghost">{t(ui.common.allServices)}</Link>
          </div>
        </div>
      </article>
      <ContactBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}
