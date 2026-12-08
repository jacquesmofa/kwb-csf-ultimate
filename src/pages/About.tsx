import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { about, home, site, ui } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import { ContactBand, PageHero, Title } from '../components/Bits';

export default function About() {
  const { t, o, other, to, lang } = useLang();
  const a = about;
  const l = a.leader;
  return (
    <>
      <PageHero hero={a.hero} />

      {/* Story + mission/vision */}
      <section className="bg-white py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <Title as="h2" text={a.storyTitle} className="text-4xl font-bold" echoClass="text-xl" />
            <div className="prose-kwb mt-8 text-lg text-muted">{a.story.map((p, i) => <p key={i}>{t(p)}</p>)}</div>
          </div>
          <div className="space-y-5 lg:col-span-5" data-reveal style={{ ['--d' as string]: '120ms' }}>
            {[{ k: lang === 'fr' ? 'Mission' : 'Mission', v: a.mission, c: 'bg-cobalt' }, { k: lang === 'fr' ? 'Vision' : 'Vision', v: a.vision, c: 'bg-ink' }].map((b) => (
              <div key={b.k} className={`on-dark rounded-3xl p-8 text-white ${b.c}`}>
                <p className="eyebrow">{b.k}</p>
                <p className="mt-4 text-xl leading-snug" style={{ fontFamily: 'var(--font-display)' }}>{t(b.v)}</p>
              </div>
            ))}
            <div className="rounded-3xl bg-ember-soft p-8">
              <p className="text-4xl font-bold text-ember-deep" style={{ fontFamily: 'var(--font-display)' }}>{a.ubuntu.word}</p>
              <p className="mt-3 text-xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>{lang === 'fr' ? `« ${t(a.ubuntu.text)} »` : `“${t(a.ubuntu.text)}”`}</p>
              <p className="mt-3 text-sm text-muted">{t(a.ubuntu.note)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Structure */}
      <section className="py-20 lg:py-28">
        <div className="wrap">
          <div className="max-w-3xl" data-reveal>
            <p className="eyebrow">{t(ui.nav.aboutUs)}</p>
            <Title as="h2" text={a.structureTitle} className="mt-4 text-4xl font-bold sm:text-5xl" echoClass="text-xl" />
            <p className="mt-5 text-lg text-muted">{t(a.structureLead)}</p>
          </div>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line md:grid-cols-2 lg:grid-cols-4">
            {a.structure.map((s, i) => (
              <li key={i} className="relative bg-parchment p-7" data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
                <span className="text-sm font-semibold text-ember" style={{ fontFamily: 'var(--font-display)' }}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-xl font-semibold">{t(s.title)}</h3>
                <p className="mt-3 text-muted">{t(s.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Leader */}
      <section className="on-dark bg-ink text-white">
        <div className="perfs" aria-hidden />
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <div className="lg:col-span-5" data-reveal>
            <div className="film overflow-hidden rounded-[2rem] py-[14px]">
              <Photo src={l.image} alt={t(l.imageAlt)} sizes="(min-width:1024px) 38vw, 100vw" className="aspect-[4/5] w-full object-cover object-top" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-reveal style={{ ['--d' as string]: '120ms' }}>
            <p className="eyebrow">{t(l.role)}</p>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">{lang === 'fr' ? l.nameFr : l.name}</h2>
            <p className="mt-3 text-lg font-semibold text-[#f4a585]" style={{ fontFamily: 'var(--font-display)' }}>{l.credentials}</p>
            <div className="prose-kwb mt-6 text-lg text-white/80">{l.bio.map((p, i) => <p key={i}>{t(p)}</p>)}</div>
          </div>
        </div>
        <div className="perfs" aria-hidden />
      </section>

      {/* Values */}
      <section className="wrap py-20 lg:py-28">
        <div data-reveal>
          <Title as="h2" text={a.valuesTitle} className="text-4xl font-bold sm:text-5xl" echoClass="text-xl" />
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {a.values.map((v, i) => (
            <li key={i} className="card-lift rounded-3xl bg-white p-7 ring-1 ring-line" data-reveal style={{ ['--d' as string]: `${(i % 3) * 90}ms` }}>
              <p className="flex items-baseline justify-between gap-3">
                <span className="text-2xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>{t(v.title)}</span>
                <span className="text-sm text-muted" lang={other}>{o(v.title)}</span>
              </p>
              <p className="mt-3 text-muted">{t(v.text)}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Offices */}
      <section className="bg-white py-20">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5" data-reveal>
            <Title as="h2" text={a.officesTitle} className="text-4xl font-bold" echoClass="text-xl" />
            <ul className="mt-8 space-y-6">
              {site.offices.map((of) => (
                <li key={of.postal} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sky text-cobalt-deep"><Icon name="pin" /></span>
                  <span className="text-lg">{of.name && <strong className="block font-semibold">{of.name}</strong>}{t(of.street)}<br />{of.city} ({of.region}) {of.postal}</span>
                </li>
              ))}
            </ul>
            <Link to={to('/contact')} className="btn btn-ember mt-8">{t(ui.nav.contact)}<Icon name="arrow" className="w-4 h-4" /></Link>
          </div>
          <div className="lg:col-span-7" data-reveal style={{ ['--d' as string]: '120ms' }}>
            <Photo src="/media/photos/s-toronto-dusk.webp" alt={lang === 'fr' ? 'Toronto au crépuscule, avec la tour CN' : 'Toronto at dusk, with the CN Tower'} sizes="(min-width:1024px) 55vw, 100vw" className="aspect-[16/10] w-full rounded-[2rem] object-cover" />
          </div>
        </div>
      </section>

      <ContactBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}
