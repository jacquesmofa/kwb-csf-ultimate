import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { contact, services, site, ui } from '../lib/content';
import Icon from '../components/Icon';
import { PageHero } from '../components/Bits';

export default function Contact() {
  const { t, lang, to } = useLang();
  const f = contact.form;
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const r = await fetch(site.formEndpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      setState('ok');
    } catch {
      setState('error');
    }
  }

  const field = 'mt-2 block w-full rounded-xl border-0 bg-parchment px-4 py-3 text-base ring-1 ring-line placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-cobalt';
  const phone = lang === 'fr' ? '437 875-8045' : site.phone;
  const cards = [
    { icon: 'phone', label: ui.common.call, value: phone, href: `tel:${site.phoneLink}` },
    { icon: 'mail', label: ui.common.email, value: site.email, href: `mailto:${site.email}` },
    { icon: 'clock', label: { en: 'Hours', fr: 'Heures' }, value: t(site.hours) },
  ];

  return (
    <>
      <PageHero hero={contact.hero} />
      <section className="bg-white py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {cards.map((c) => {
              const inner = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sky text-cobalt-deep"><Icon name={c.icon} /></span>
                  <span>
                    <span className="block text-sm text-muted">{t(c.label)}</span>
                    <span className="block break-all text-lg font-semibold" style={{ fontFamily: 'var(--font-display)' }}>{c.value}</span>
                  </span>
                </>
              );
              return c.href
                ? <a key={c.icon} href={c.href} className="card-lift flex items-center gap-4 rounded-2xl bg-parchment p-5 ring-1 ring-line">{inner}</a>
                : <div key={c.icon} className="flex items-center gap-4 rounded-2xl bg-parchment p-5 ring-1 ring-line">{inner}</div>;
            })}
            <div className="on-dark rounded-3xl bg-ink p-7 text-white">
              <h2 className="text-xl font-bold">{t(contact.officesTitle)}</h2>
              <ul className="mt-5 space-y-5">
                {site.offices.map((o) => {
                  const q = encodeURIComponent(`${t(o.street)}, ${o.city}, ${o.region} ${o.postal}, Canada`);
                  return (
                    <li key={o.postal} className="flex gap-3">
                      <Icon name="pin" className="mt-1 w-5 h-5 shrink-0 text-[#9cc8ec]" />
                      <span>
                        {o.name && <strong className="block">{o.name}</strong>}
                        {t(o.street)}<br />{o.city} ({o.region}) {o.postal}
                        <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener" className="mt-1 flex items-center gap-1 text-sm font-semibold text-[#9cc8ec] hover:text-white">{t(contact.mapLabel)}<Icon name="arrowUp" className="w-3.5 h-3.5" /></a>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[2rem] p-6 ring-1 ring-line sm:p-10">
              <h2 className="text-3xl font-bold">{t(f.title)}</h2>
              {state === 'ok' ? (
                <div role="status" className="mt-8 flex gap-4 rounded-2xl bg-sky p-6">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cobalt text-white"><Icon name="check" /></span>
                  <p className="text-lg">{t(f.success)}</p>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-8 grid gap-5 sm:grid-cols-2">
                  <input type="hidden" name="_subject" value={lang === 'fr' ? 'Nouveau message du site Web (FR)' : 'New website message (EN)'} />
                  <input type="hidden" name="page_language" value={lang === 'fr' ? 'Français' : 'English'} />
                  <label className="text-sm font-semibold">{t(f.name)} *<input required name="name" autoComplete="name" className={field} /></label>
                  <label className="text-sm font-semibold">{t(f.email)} *<input required type="email" name="email" autoComplete="email" className={field} /></label>
                  <label className="text-sm font-semibold">{t(f.phone)}<input type="tel" name="phone" autoComplete="tel" className={field} /></label>
                  <label className="text-sm font-semibold">{t(f.organization)}<input name="organization" autoComplete="organization" className={field} /></label>
                  <label className="text-sm font-semibold">{t(f.service)}
                    <select name="service" className={field} defaultValue="">
                      <option value="">—</option>
                      {services.items.map((s) => <option key={s.slug} value={s.title.en}>{t(s.title)}</option>)}
                      <option value="Policies & governance">{t(f.servicePolicies)}</option>
                      <option value="Training">{t(f.serviceTraining)}</option>
                      <option value="Other">{t(f.serviceOther)}</option>
                    </select>
                  </label>
                  <fieldset className="text-sm font-semibold">
                    <legend>{t(f.language)}</legend>
                    <div className="mt-2 flex gap-2">
                      {[['English', 'EN'], ['Français', 'FR']].map(([v, k]) => (
                        <label key={k} className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-parchment py-3 ring-1 ring-line has-[:checked]:bg-cobalt has-[:checked]:text-white has-[:checked]:ring-cobalt">
                          <input type="radio" name="preferred_language" value={v} defaultChecked={(lang === 'fr') === (k === 'FR')} className="sr-only" />{v}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <label className="text-sm font-semibold sm:col-span-2">{t(f.message)} *<textarea required name="message" rows={6} maxLength={3000} className={field} /></label>
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                  {state === 'error' && <p role="alert" className="rounded-xl bg-ember-soft p-4 text-ember-deep sm:col-span-2">{t(f.error)}</p>}
                  <div className="sm:col-span-2">
                    <button type="submit" disabled={state === 'sending'} className="btn btn-ember disabled:opacity-60">{t(state === 'sending' ? f.sending : f.send)}<Icon name="arrow" className="w-4 h-4" /></button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="wrap py-16 text-center">
        <Link to={to('/services')} className="inline-flex items-center gap-2 font-semibold text-cobalt-deep">{t(ui.common.allServices)}<Icon name="arrow" className="w-4 h-4" /></Link>
      </section>
    </>
  );
}
