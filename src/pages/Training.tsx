import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { training, home, ui } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import { ContactBand, PageHero, Title } from '../components/Bits';

export default function Training() {
  const { t, o, other } = useLang();
  const tr = training;
  const c = ui.common;
  const { hash } = useLocation();
  const [active, setActive] = useState(tr.programs[0].id);
  useEffect(() => {
    const id = hash.slice(1);
    if (tr.programs.some((p) => p.id === id)) {
      setActive(id);
      setTimeout(() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  }, [hash]); // eslint-disable-line react-hooks/exhaustive-deps
  const p = tr.programs.find((x) => x.id === active) ?? tr.programs[0];

  return (
    <>
      <PageHero hero={tr.hero} />

      <section className="bg-white py-16">
        <div className="wrap">
          <Title as="h2" text={tr.approachTitle} className="text-3xl font-bold" echoClass="text-lg" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {tr.approach.map((a, i) => (
              <li key={i} className="rounded-2xl bg-parchment p-6 ring-1 ring-line" data-reveal style={{ ['--d' as string]: `${i * 70}ms` }}>
                <p className="text-lg font-semibold" style={{ fontFamily: 'var(--font-display)' }}>{t(a.title)}</p>
                <p className="mt-2 text-sm text-muted">{t(a.text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Program explorer: tabs on desktop, scrollable chips on mobile */}
      <section id="programs" className="py-20 lg:py-28">
        <div className="wrap">
          <p className="eyebrow">{t(ui.nav.training)}</p>
          <div role="tablist" aria-label={t(ui.nav.training)} className="snap-row mt-6 pb-2" style={{ gridAutoColumns: 'max-content' }}>
            {tr.programs.map((x, i) => (
              <button key={x.id} id={`tab-${x.id}`} role="tab" type="button" aria-selected={x.id === active} aria-controls="program-panel"
                onClick={() => setActive(x.id)}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition-colors ${x.id === active ? 'bg-ink text-white' : 'bg-white ring-1 ring-line hover:ring-ink'}`}
                style={{ fontFamily: 'var(--font-display)' }}>
                <span className="mr-2 text-ember">{String(i + 1).padStart(2, '0')}</span>{t(x.title)}
              </button>
            ))}
          </div>

          <article id="program-panel" role="tabpanel" aria-labelledby={`tab-${p.id}`} key={p.id} className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="film overflow-hidden rounded-[1.75rem] bg-ink py-[14px]">
                <Photo src={p.image} alt="" sizes="(min-width:1024px) 38vw, 100vw" className="aspect-[4/3] w-full object-cover" />
              </div>
              <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[[c.duration, p.duration], [c.audience, p.audience], [c.format, p.format]].map(([k, v], i) => (
                  <div key={i} className="rounded-2xl bg-white p-4 ring-1 ring-line">
                    <dt className="text-xs uppercase tracking-[.12em] text-muted">{t(k)}</dt>
                    <dd className="mt-1 text-sm font-semibold">{t(v)}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold sm:text-4xl">{t(p.title)}</h2>
              <p className="echo mt-2 text-lg" lang={other} data-lang={other.toUpperCase()}>{o(p.title)}</p>
              <p className="mt-5 text-lg text-muted">{t(p.summary)}</p>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[.14em] text-cobalt-deep">{t(c.objectives)}</h3>
                  <ul className="mt-3 space-y-2">{p.objectives.map((x, i) => <li key={i} className="flex gap-2"><Icon name="check" className="mt-1 w-4 h-4 shrink-0 text-cobalt" />{t(x)}</li>)}</ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[.14em] text-cobalt-deep">{t(c.topics)}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">{p.topics.map((x, i) => <li key={i} className="rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-line">{t(x)}</li>)}</ul>
                </div>
              </div>
              <div className="mt-8 rounded-2xl bg-ember-soft p-6">
                <p className="text-sm font-semibold uppercase tracking-[.14em] text-ember-deep">{t(c.outcome)}</p>
                <p className="mt-2 text-lg">{t(p.outcome)}</p>
              </div>
            </div>
          </article>
          {/* Every program is also in the page for search engines and printing */}
          <ul className="sr-only">{tr.programs.map((x) => <li key={x.id} id={x.id}>{t(x.title)}: {t(x.summary)}</li>)}</ul>
        </div>
      </section>
      <ContactBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}
