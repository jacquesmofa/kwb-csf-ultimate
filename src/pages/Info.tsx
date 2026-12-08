import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { policies, approach, sectors, services, home, ui } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import { ContactBand, PageHero, Title } from '../components/Bits';

export function Policies() {
  const { t } = useLang();
  const p = policies;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PageHero hero={p.hero} />
      <section className="bg-white py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32" data-reveal>
              <Title as="h2" text={p.areasTitle} className="text-3xl font-bold sm:text-4xl" echoClass="text-lg" />
            </div>
          </div>
          <ul className="divide-y divide-line border-y border-line lg:col-span-8">
            {p.areas.map((a, i) => {
              const isOpen = open === i;
              return (
                <li key={i}>
                  <h3>
                    <button type="button" aria-expanded={isOpen} aria-controls={`area-${i}`} onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center gap-5 py-6 text-left">
                      <span className="text-sm font-semibold text-ember" style={{ fontFamily: 'var(--font-display)' }}>{String(i + 1).padStart(2, '0')}</span>
                      <span className="flex-1">
                        <span className="block text-xl font-semibold sm:text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{t(a.title)}</span>
                        <span className="mt-1 block text-muted">{t(a.text)}</span>
                      </span>
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1 ring-line transition-transform ${isOpen ? 'rotate-180 bg-ink text-white' : ''}`}><Icon name="down" className="w-4 h-4" /></span>
                    </button>
                  </h3>
                  <div id={`area-${i}`} className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-quint)] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <ul className="grid gap-2 pb-7 pl-10 sm:grid-cols-2">
                        {a.items.map((x, j) => <li key={j} className="flex gap-2"><Icon name="check" className="mt-1 w-4 h-4 shrink-0 text-cobalt" />{t(x)}</li>)}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="py-20 lg:py-28">
        <div className="wrap">
          <Title as="h2" text={p.stepsTitle} className="max-w-3xl text-3xl font-bold sm:text-4xl" echoClass="text-lg" />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.steps.map((s, i) => (
              <li key={i} className="relative overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-line" data-reveal style={{ ['--d' as string]: `${(i % 3) * 90}ms` }}>
                <span aria-hidden className="absolute -right-3 -top-6 text-[6rem] font-bold leading-none text-sky" style={{ fontFamily: 'var(--font-display)' }}>{i + 1}</span>
                <p className="relative text-xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>{t(s.title)}</p>
                <p className="relative mt-3 text-muted">{t(s.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ContactBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}

export function Approach() {
  const { t, o, other } = useLang();
  const a = approach;
  return (
    <>
      <PageHero hero={a.hero} />
      <section className="bg-white py-20 lg:py-28">
        <div className="wrap">
          <Title as="h2" text={a.principlesTitle} className="text-3xl font-bold sm:text-4xl" echoClass="text-lg" />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
            {a.principles.map((p, i) => (
              <li key={i} className="bg-white p-8" data-reveal style={{ ['--d' as string]: `${(i % 3) * 90}ms` }}>
                <span className="text-sm font-semibold text-ember" style={{ fontFamily: 'var(--font-display)' }}>{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-3 text-xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>{t(p.title)}</p>
                <p className="mt-1 text-sm text-muted" lang={other}>{o(p.title)}</p>
                <p className="mt-3 text-muted">{t(p.text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="on-dark bg-ink py-20 text-white lg:py-28">
        <div className="wrap">
          <Title as="h2" text={a.stepsTitle} className="text-3xl font-bold sm:text-4xl" echoClass="text-lg" />
          <ol className="mt-14 space-y-4">
            {a.steps.map((s, i) => (
              <li key={i} className="grid gap-4 rounded-3xl bg-white/5 p-7 ring-1 ring-white/10 md:grid-cols-12 md:items-center" data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
                <span className="text-5xl font-bold text-[#9cc8ec] md:col-span-1" style={{ fontFamily: 'var(--font-display)' }}>{i + 1}</span>
                <p className="text-2xl font-semibold md:col-span-4" style={{ fontFamily: 'var(--font-display)' }}>{t(s.title)}</p>
                <p className="text-white/75 md:col-span-5">{t(s.text)}</p>
                <p className="md:col-span-2 md:text-right"><span className="inline-block rounded-full bg-ember px-3 py-1 text-sm font-semibold">{t(s.time)}</span></p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="py-20">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Title as="h2" text={a.deliveryTitle} className="text-3xl font-bold sm:text-4xl" echoClass="text-lg" />
            <ul className="mt-8 flex flex-wrap gap-3">
              {a.delivery.map((d, i) => <li key={i} className="rounded-full bg-white px-5 py-2.5 font-semibold ring-1 ring-line" style={{ fontFamily: 'var(--font-display)' }}>{t(d)}</li>)}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            <Photo src="/media/photos/s-whiteboard-red.webp" alt="" sizes="30vw" className="aspect-[3/4] w-full rounded-3xl object-cover" />
            <Photo src="/media/photos/s-mentor.webp" alt="" sizes="30vw" className="mt-10 aspect-[3/4] w-full rounded-3xl object-cover" />
          </div>
        </div>
      </section>
      <ContactBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}

export function Sectors() {
  const { t, to } = useLang();
  const s = sectors;
  const byslug = Object.fromEntries(services.items.map((x) => [x.slug, x]));
  return (
    <>
      <PageHero hero={s.hero} />
      <section className="bg-white py-20 lg:py-28">
        <ul className="wrap grid gap-8">
          {s.sectors.map((x, i) => (
            <li key={i} className="grid items-center gap-8 lg:grid-cols-12" data-reveal>
              <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-2 lg:col-start-8 lg:row-start-1' : ''}`}>
                <Photo src={x.image} alt="" sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[16/10] w-full rounded-[1.75rem] object-cover" />
              </div>
              <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-1 lg:col-start-1 lg:row-start-1' : 'lg:col-start-7'}`}>
                <span className="text-sm font-semibold text-ember" style={{ fontFamily: 'var(--font-display)' }}>{String(i + 1).padStart(2, '0')}</span>
                <Title as="h2" text={x.title} className="mt-2 text-3xl font-bold" echoClass="text-base" />
                <p className="mt-4 text-lg text-muted">{t(x.text)}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {x.services.map((sl) => byslug[sl] && (
                    <li key={sl}><Link to={to(`/services/${sl}`)} className="inline-flex items-center gap-1.5 rounded-full bg-sky/70 px-3.5 py-1.5 text-sm font-medium text-cobalt-deep hover:bg-sky">{t(byslug[sl].title)}<Icon name="arrow" className="w-3.5 h-3.5" /></Link></li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap py-20">
        <div className="rounded-[2rem] bg-ember-soft p-8 sm:p-12" data-reveal>
          <Title as="h2" text={s.peopleTitle} className="text-3xl font-bold" echoClass="text-lg" />
          <p className="mt-4 max-w-3xl text-lg">{t(s.people)}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={to('/services/employment-readiness')} className="btn btn-ghost">{t(byslug['employment-readiness'].title)}</Link>
            <Link to={to('/services/tax-preparation')} className="btn btn-ghost">{t(byslug['tax-preparation'].title)}</Link>
            <Link to={to('/training')} className="btn btn-ghost">{t(ui.nav.training)}</Link>
          </div>
        </div>
      </section>
      <ContactBand title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}
