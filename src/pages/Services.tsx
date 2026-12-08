import { Link, useParams } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { home, services, sectors, policies, ui } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import { ContactBand, PageHero, SwipeRow, Title } from '../components/Bits';
import NotFound from './NotFound';

export function Services() {
  const { t, o, other, to } = useLang();
  const s = services;
  return (
    <>
      <PageHero hero={s.hero} />
      <section className="bg-white py-20 lg:py-28">
        <ul className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {s.items.map((it, i) => (
            <li key={it.slug} data-reveal style={{ ['--d' as string]: `${(i % 3) * 90}ms` }}>
              <Link to={to(`/services/${it.slug}`)} className="card-lift group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-parchment ring-1 ring-line">
                <div className="relative overflow-hidden">
                  <Photo src={it.image} alt="" sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 100vw" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-ember" style={{ fontFamily: 'var(--font-display)' }}>{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h2 className="text-2xl font-semibold">{t(it.title)}</h2>
                  <p className="mt-1 text-sm text-muted" lang={other}>{o(it.title)}</p>
                  <p className="mt-4 flex-1 text-muted">{t(it.short)}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-cobalt-deep transition-all group-hover:gap-3">{t(ui.common.learnMore)}<Icon name="arrow" className="w-4 h-4" /></span>
                </div>
              </Link>
            </li>
          ))}
          <li className="on-dark flex flex-col justify-between rounded-[1.75rem] bg-ink p-8 text-white" data-reveal>
            <div>
              <p className="eyebrow">{t(ui.nav.policies)}</p>
              <p className="mt-4 text-2xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>{t(policies.hero.title)}</p>
              <p className="mt-4 text-white/75">{t(policies.hero.lead)}</p>
            </div>
            <Link to={to('/policies')} className="btn btn-ghost mt-8 self-start text-white">{t(ui.common.learnMore)}<Icon name="arrow" className="w-4 h-4" /></Link>
          </li>
        </ul>
      </section>
      <section className="wrap pb-4 pt-16"><p className="mx-auto max-w-3xl text-center text-xl text-muted" style={{ fontFamily: 'var(--font-display)' }}>{t(s.specialists)}</p></section>
      <ContactBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}

export function Service() {
  const { slug } = useParams();
  const { t, to, o, other } = useLang();
  const idx = services.items.findIndex((x) => x.slug === slug);
  const s = services.items[idx];
  if (!s) return <NotFound />;
  const related = sectors.sectors.filter((x) => x.services.includes(s.slug));
  const others = services.items.filter((x) => x.slug !== s.slug);
  const c = ui.common;
  return (
    <>
      <section>
        <div className="wrap pt-8">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link to={to('/')} className="hover:text-ink">{t(ui.nav.home)}</Link> <span aria-hidden>/</span>{' '}
            <Link to={to('/services')} className="hover:text-ink">{t(ui.nav.services)}</Link> <span aria-hidden>/</span>{' '}
            <span aria-current="page" className="text-ink">{t(s.title)}</span>
          </nav>
        </div>
        <div className="wrap grid gap-10 pb-16 pt-8 lg:grid-cols-12 lg:items-end lg:pb-20">
          <div className="lg:col-span-7">
            <p className="eyebrow">{t(ui.nav.services)} · {String(idx + 1).padStart(2, '0')}</p>
            <Title text={s.title} className="mt-5 text-[2.3rem] font-bold sm:text-5xl lg:text-[3.4rem]" echoClass="text-lg sm:text-xl" />
            <p className="mt-6 text-xl text-ink/85" style={{ fontFamily: 'var(--font-display)' }}>{t(s.short)}</p>
          </div>
          <div className="lg:col-span-5">
            <div className="film overflow-hidden rounded-[1.75rem] bg-ink py-[14px]">
              <Photo src={s.image} alt={t(s.title)} priority sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xl leading-relaxed text-ink/85" data-reveal>{t(s.intro)}</p>
            <h2 className="mt-12 text-2xl font-bold" data-reveal>{t(c.whatWeDo)}</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.does.map((d, i) => (
                <li key={i} className="flex gap-3 rounded-2xl bg-parchment p-4 ring-1 ring-line" data-reveal style={{ ['--d' as string]: `${(i % 2) * 80}ms` }}>
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cobalt text-white"><Icon name="check" className="w-3.5 h-3.5" /></span>
                  <span>{t(d)}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl bg-sky/60 p-8" data-reveal>
              <h2 className="text-xl font-bold">{t(c.forWho)}</h2>
              <ul className="mt-4 space-y-2">{s.forWho.map((f, i) => <li key={i} className="flex gap-3"><Icon name="arrow" className="mt-1 w-4 h-4 shrink-0 text-cobalt-deep" />{t(f)}</li>)}</ul>
            </div>
            <div className="on-dark rounded-3xl bg-ink p-8 text-white" data-reveal style={{ ['--d' as string]: '100ms' }}>
              <h2 className="text-xl font-bold">{t(c.outcome)}</h2>
              <p className="mt-3 text-lg text-white/85">{t(s.outcome)}</p>
              <Link to={to('/contact')} className="btn btn-ember mt-6">{t(c.book)}<Icon name="arrow" className="w-4 h-4" /></Link>
            </div>
            {related.length > 0 && (
              <div className="rounded-3xl p-8 ring-1 ring-line" data-reveal style={{ ['--d' as string]: '180ms' }}>
                <h2 className="text-sm font-semibold uppercase tracking-[.14em] text-muted">{t(ui.nav.sectors)}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">{related.map((r, i) => <li key={i}><Link to={to('/sectors')} className="inline-block rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-line hover:ring-ink">{t(r.title)}</Link></li>)}</ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <h2 className="text-3xl font-bold">{t(c.otherServices)}</h2>
          <p className="echo mt-2" lang={other} data-lang={other.toUpperCase()}>{o(c.otherServices)}</p>
          <div className="mt-10">
            <SwipeRow label={t(c.otherServices)} itemWidth="min(75vw, 18rem)">
              {others.map((x) => (
                <Link key={x.slug} to={to(`/services/${x.slug}`)} className="card-lift group overflow-hidden rounded-3xl bg-white ring-1 ring-line">
                  <Photo src={x.image} alt="" sizes="288px" className="aspect-[16/10] w-full object-cover" />
                  <p className="p-5 text-lg font-semibold leading-snug" style={{ fontFamily: 'var(--font-display)' }}>{t(x.title)}</p>
                </Link>
              ))}
            </SwipeRow>
          </div>
        </div>
      </section>
      <ContactBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}
