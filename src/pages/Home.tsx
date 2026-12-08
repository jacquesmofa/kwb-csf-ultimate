import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { home, services, training, sectors, approach, about, gallery, site, ui } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import Lightbox from '../components/Lightbox';
import { ContactBand, SwipeRow, Title } from '../components/Bits';

export default function Home() {
  const { t, o, to, lang, other } = useLang();
  const q = (s: string, l = lang) => (l === 'fr' ? `« ${s} »` : `“${s}”`);
  const h = home;
  const [view, setView] = useState<number | null>(null);
  const shots = h.galleryPhotos.map((src) => ({ src, alt: t(gallery.photos.find((p) => p.src === src)?.alt) }));

  return (
    <>
      {/* HERO: bilingual headline, two photos framed as film frames */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full border-[28px] border-sky/70" />
        <div className="wrap relative grid gap-12 pb-16 pt-10 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-7 lg:pt-6">
            <p className="eyebrow">{t(h.hero.eyebrow)}</p>
            <h1 className="mt-6 text-[2.5rem] font-bold leading-[1.04] sm:text-6xl lg:text-[4.1rem]">{t(h.hero.title)}</h1>
            <p className="echo mt-5 max-w-2xl text-xl sm:text-2xl" lang={other} data-lang={other.toUpperCase()}>{o(h.hero.title)}</p>
            <p className="mt-7 max-w-xl text-lg text-muted">{t(h.hero.lead)}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to={to('/contact')} className="btn btn-ember">{t(ui.common.book)}<Icon name="arrow" className="w-4 h-4" /></Link>
              <Link to={to('/services')} className="btn btn-ghost">{t(ui.common.allServices)}</Link>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="film ml-auto w-[86%] overflow-hidden rounded-[1.75rem] bg-ink py-[14px] shadow-[0_40px_80px_-40px_rgb(11_29_49/.6)]">
              <Photo src={h.hero.image} alt={t(h.hero.imageAlt)} priority sizes="(min-width: 1024px) 36vw, 86vw" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="absolute -bottom-8 left-0 w-[46%] overflow-hidden rounded-2xl border-[6px] border-parchment shadow-xl sm:-bottom-10">
              <Photo src={h.hero.image2} alt={t(h.hero.image2Alt)} sizes="20vw" className="aspect-square w-full object-cover" />
            </div>
            <div className="absolute -left-2 top-8 hidden rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-line sm:block">
              <p className="text-xs uppercase tracking-[.14em] text-muted">{lang === 'fr' ? 'Service offert en' : 'Service in'}</p>
              <p className="mt-1 flex items-center gap-2 font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
                <span className="rounded bg-cobalt px-1.5 py-0.5 text-xs text-white">EN</span>English
                <span className="rounded bg-ember px-1.5 py-0.5 text-xs text-white">FR</span>Français
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE: every service, both languages */}
      <div className="border-y border-line bg-white py-4 overflow-hidden" aria-hidden>
        <div className="marquee">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {services.items.map((s) => (
                <span key={s.slug} className="flex items-center whitespace-nowrap px-6 text-lg" style={{ fontFamily: 'var(--font-display)' }}>
                  <span className="font-semibold">{t(s.title)}</span>
                  <span className="mx-3 text-muted/60">/</span>
                  <span className="font-light text-muted">{o(s.title)}</span>
                  <span className="ml-6 inline-block h-2 w-2 rounded-full bg-ember" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* FACTS + INTRO */}
      <section className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-6" data-reveal>
          <Title as="h2" text={h.introTitle} className="text-3xl font-bold sm:text-4xl" echoClass="text-lg" />
          <p className="mt-6 text-lg text-muted">{t(h.intro)}</p>
          <Link to={to('/about')} className="mt-8 inline-flex items-center gap-2 font-semibold text-cobalt-deep hover:gap-3 transition-all">{t(ui.nav.aboutUs)}<Icon name="arrow" className="w-4 h-4" /></Link>
        </div>
        <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-3xl bg-line ring-1 ring-line lg:col-span-6" data-reveal style={{ ['--d' as string]: '120ms' }}>
          {h.facts.map((f) => (
            <div key={f.value} className="bg-parchment p-6 sm:p-8">
              <dt className="sr-only">{t(f.label)}</dt>
              <dd className="text-4xl font-bold text-cobalt-deep sm:text-5xl" style={{ fontFamily: 'var(--font-display)' }}>{f.value}</dd>
              <dd className="mt-2 text-sm text-muted">{t(f.label)}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* SERVICES INDEX: numbered rows, picture appears on hover (desktop), swipe cards (mobile) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <p className="eyebrow">{t(ui.nav.services)}</p>
              <Title as="h2" text={h.servicesTitle} className="mt-4 text-4xl font-bold sm:text-5xl" echoClass="text-xl" />
            </div>
            <p className="text-lg text-muted lg:col-span-5">{t(h.servicesLead)}</p>
          </div>
          <ol className="mt-14 hidden border-t border-line lg:block">
            {services.items.map((s, i) => (
              <li key={s.slug} className="idx-row relative border-b border-line">
                <Link to={to(`/services/${s.slug}`)} className="group grid grid-cols-12 items-center gap-6 py-6 transition-colors hover:bg-parchment/60">
                  <span className="col-span-1 pl-2 text-sm font-semibold tabular-nums text-ember" style={{ fontFamily: 'var(--font-display)' }}>{String(i + 1).padStart(2, '0')}</span>
                  <span className="col-span-5">
                    <span className="block text-2xl font-semibold transition-transform duration-300 group-hover:translate-x-2" style={{ fontFamily: 'var(--font-display)' }}>{t(s.title)}</span>
                    <span className="mt-1 block text-sm text-muted" lang={other}>{o(s.title)}</span>
                  </span>
                  <span className="col-span-5 text-muted">{t(s.short)}</span>
                  <span className="col-span-1 flex justify-end pr-2"><span className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-line transition-colors group-hover:bg-ink group-hover:text-white"><Icon name="arrowUp" className="w-4 h-4" /></span></span>
                </Link>
                <div className="idx-img pointer-events-none absolute right-24 top-1/2 z-10 w-56 -translate-y-1/2 overflow-hidden rounded-xl shadow-2xl">
                  <Photo src={s.image} alt="" sizes="224px" className="aspect-[4/3] w-full object-cover" />
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 lg:hidden">
            <SwipeRow label={t(h.servicesTitle)}>
              {services.items.map((s, i) => (
                <Link key={s.slug} to={to(`/services/${s.slug}`)} className="group overflow-hidden rounded-3xl bg-parchment ring-1 ring-line">
                  <Photo src={s.image} alt="" sizes="80vw" className="aspect-[16/10] w-full object-cover" />
                  <div className="p-5">
                    <span className="text-sm font-semibold text-ember">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-1 text-xl font-semibold">{t(s.title)}</h3>
                    <p className="mt-2 text-sm text-muted">{t(s.short)}</p>
                  </div>
                </Link>
              ))}
            </SwipeRow>
          </div>
        </div>
      </section>

      {/* UBUNTU */}
      <section className="on-dark relative overflow-hidden bg-ink text-white">
        <div className="perfs" aria-hidden />
        <div className="wrap grid gap-10 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <p aria-hidden className="select-none text-[5.5rem] font-bold leading-none text-white/[.07] sm:text-[9rem] lg:col-span-12 lg:-mb-24" style={{ fontFamily: 'var(--font-display)' }}>Ubuntu</p>
          <blockquote className="lg:col-span-8" data-reveal>
            <p className="text-3xl font-semibold leading-tight sm:text-5xl" style={{ fontFamily: 'var(--font-display)' }}>{q(t(h.ubuntu))}</p>
            <p className="echo mt-5 text-lg sm:text-xl" lang={other} data-lang={other.toUpperCase()}>{q(o(h.ubuntu), other)}</p>
            <footer className="mt-6 text-white/70">{t(h.ubuntuNote)}</footer>
          </blockquote>
          <div className="lg:col-span-4" data-reveal style={{ ['--d' as string]: '150ms' }}>
            <div className="film overflow-hidden rounded-3xl py-[14px]">
              <Photo src="/media/photos/g-traditional-pair.webp" alt={t(gallery.photos.find((p) => p.src.endsWith('g-traditional-pair.webp'))?.alt)} sizes="(min-width:1024px) 30vw, 90vw" className="aspect-[4/5] w-full object-cover" />
            </div>
          </div>
        </div>
        <div className="perfs" aria-hidden />
      </section>

      {/* METHOD */}
      <section className="wrap py-20 lg:py-28">
        <div className="max-w-3xl" data-reveal>
          <p className="eyebrow">{t(ui.nav.approach)}</p>
          <Title as="h2" text={h.methodTitle} className="mt-4 text-4xl font-bold sm:text-5xl" echoClass="text-xl" />
        </div>
        <ol className="relative mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden className="absolute left-0 right-0 top-[1.35rem] hidden h-[2px] bg-[repeating-linear-gradient(90deg,var(--color-line)_0_10px,transparent_10px_18px)] lg:block" />
          {approach.steps.map((s, i) => (
            <li key={i} className="relative" data-reveal style={{ ['--d' as string]: `${i * 110}ms` }}>
              <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full bg-ink text-sm font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>{i + 1}</span>
              <h3 className="mt-5 text-xl font-semibold">{t(s.title)}</h3>
              <p className="mt-1 text-sm font-medium text-ember">{t(s.time)}</p>
              <p className="mt-3 text-muted">{t(s.text)}</p>
            </li>
          ))}
        </ol>
        <Link to={to('/approach')} className="mt-12 inline-flex items-center gap-2 font-semibold text-cobalt-deep">{t(ui.nav.approach)}<Icon name="arrow" className="w-4 h-4" /></Link>
      </section>

      {/* FOUNDER */}
      <section className="bg-sand/60">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
          <div className="relative lg:col-span-5" data-reveal>
            <div className="overflow-hidden rounded-[2rem] bg-ink">
              <Photo src={about.leader.image} alt={t(about.leader.imageAlt)} sizes="(min-width:1024px) 38vw, 100vw" className="aspect-[4/5] w-full object-cover object-top" />
            </div>
            <p className="absolute -bottom-5 right-5 rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-white shadow-lg" style={{ fontFamily: 'var(--font-display)' }}>{about.leader.credentials}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-reveal style={{ ['--d' as string]: '120ms' }}>
            <p className="eyebrow">{t(about.leader.role)}</p>
            <Title as="h2" text={h.founderTitle} className="mt-4 text-4xl font-bold sm:text-5xl" echoClass="text-xl" />
            <p className="mt-6 text-lg text-muted">{t(h.founderText)}</p>
            <Link to={to('/about')} className="btn btn-ghost mt-8">{t(ui.common.learnMore)}<Icon name="arrow" className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* TRAINING SWIPE */}
      <section className="py-20 lg:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
            <div>
              <p className="eyebrow">{t(ui.nav.training)}</p>
              <Title as="h2" text={h.trainingTitle} className="mt-4 text-4xl font-bold sm:text-5xl" echoClass="text-xl" />
              <p className="mt-4 max-w-xl text-lg text-muted">{t(h.trainingLead)}</p>
            </div>
            <Link to={to('/training')} className="btn btn-ghost">{t(ui.nav.training)}<Icon name="arrow" className="w-4 h-4" /></Link>
          </div>
          <div className="mt-12">
            <SwipeRow label={t(h.trainingTitle)} itemWidth="min(80vw, 20rem)">
              {training.programs.map((p) => (
                <Link key={p.id} to={`${to('/training')}#${p.id}`} className="card-lift group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-line">
                  <Photo src={p.image} alt="" sizes="320px" className="aspect-[4/3] w-full object-cover" />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-[.14em] text-cobalt-deep">{t(p.duration)} · {t(p.audience)}</p>
                    <h3 className="mt-2 text-xl font-semibold">{t(p.title)}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted">{t(p.summary)}</p>
                  </div>
                </Link>
              ))}
            </SwipeRow>
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="bg-white py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <p className="eyebrow">{t(ui.nav.sectors)}</p>
            <Title as="h2" text={h.sectorsTitle} className="mt-4 text-4xl font-bold sm:text-5xl" echoClass="text-xl" />
            <p className="mt-6 text-muted">{t(sectors.hero.lead)}</p>
            <Link to={to('/sectors')} className="mt-8 inline-flex items-center gap-2 font-semibold text-cobalt-deep">{t(ui.common.learnMore)}<Icon name="arrow" className="w-4 h-4" /></Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {sectors.sectors.map((s, i) => (
              <li key={i} data-reveal style={{ ['--d' as string]: `${(i % 2) * 100}ms` }}>
                <Link to={to('/sectors')} className="card-lift flex h-full gap-4 rounded-2xl bg-parchment p-5 ring-1 ring-line">
                  <Photo src={s.image} alt="" sizes="96px" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                  <span>
                    <span className="block text-lg font-semibold" style={{ fontFamily: 'var(--font-display)' }}>{t(s.title)}</span>
                    <span className="mt-1 block text-sm text-muted">{t(s.text)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GALLERY STRIP */}
      <section className="py-20 lg:py-28">
        <div className="wrap flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="eyebrow">{t(ui.nav.gallery)}</p>
            <Title as="h2" text={h.galleryTitle} className="mt-4 text-4xl font-bold sm:text-5xl" echoClass="text-xl" />
            <p className="mt-4 max-w-xl text-lg text-muted">{t(h.galleryLead)}</p>
          </div>
          <Link to={to('/gallery')} className="btn btn-ghost">{t(ui.common.viewGallery)}<Icon name="arrow" className="w-4 h-4" /></Link>
        </div>
        <div className="wrap mt-12">
          <SwipeRow label={t(h.galleryTitle)} itemWidth="min(62vw, 17rem)">
            {shots.map((s, i) => (
              <button key={s.src} type="button" onClick={() => setView(i)} className="group relative overflow-hidden rounded-2xl text-left">
                <Photo src={s.src} alt={s.alt} sizes="272px" className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-12 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{s.alt}</span>
                <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-ink opacity-0 transition-opacity group-hover:opacity-100"><Icon name="expand" className="w-4 h-4" /></span>
              </button>
            ))}
          </SwipeRow>
        </div>
        {view !== null && <Lightbox shots={shots} index={view} onIndex={setView} onClose={() => setView(null)} />}
      </section>

      <ContactBand title={h.ctaTitle} text={h.ctaText} />
      <p className="sr-only">{site.name} / {site.nameFr}</p>
    </>
  );
}
