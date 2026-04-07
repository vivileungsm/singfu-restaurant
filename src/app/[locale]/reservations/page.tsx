'use client';

import { useTranslations } from 'next-intl';
import { useState, type FormEvent } from 'react';
import { FadeUp, StaggerChildren, StaggerItem } from '@/components/Reveal';

const TIMES = [
  '12:00', '12:30', '13:00', '13:30',
  '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00',
];

export default function ReservationsPage() {
  const t = useTranslations('reservations');

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    date: '', time: '', guests: '2',
    occasion: '', notes: '',
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const occasions = ['none', 'birthday', 'anniversary', 'business', 'celebration', 'other'] as const;

  return (
    <>
      {/* Header */}
      <section className="pt-36 pb-20 px-6 bg-[#2C1810] text-center">
        <FadeUp>
          <p className="text-[#C9943A] text-xs tracking-[0.4em] uppercase mb-3">SingFu</p>
          <h1 className="font-serif text-white text-5xl sm:text-6xl mb-3">{t('pageTitle')}</h1>
          <p className="text-white/40 italic tracking-widest text-sm">{t('pageSub')}</p>
        </FadeUp>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Form */}
        <div className="lg:col-span-2">
          <FadeUp>
            <p className="text-sm text-[#8A7060] leading-relaxed mb-10">{t('introText')}</p>

            {submitted ? (
              <div className="border border-[#C9943A]/30 p-12 text-center">
                <p className="font-serif text-[#C9943A] text-5xl mb-6">幸福</p>
                <h2 className="font-serif text-2xl text-[#2C1810] mb-4">{t('formSuccess')}</h2>
                <p className="text-sm text-[#8A7060] leading-relaxed mb-8">
                  {t('formSuccessMsg', {
                    name: form.name,
                    guests: form.guests,
                    date: form.date,
                    time: form.time,
                    email: form.email,
                  })}
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name:'',email:'',phone:'',date:'',time:'',guests:'2',occasion:'',notes:'' }); }}
                  className="text-xs tracking-[0.25em] uppercase text-[#C9943A] border-b border-[#C9943A]/50 pb-0.5 hover:text-[#8B2635] hover:border-[#8B2635] transition-colors"
                >
                  New Reservation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[#8A7060] mb-2">
                      {t('formName')} *
                    </label>
                    <input
                      type="text" name="name" required value={form.name} onChange={handleChange}
                      className="w-full border border-[#C9943A]/25 bg-transparent px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C9943A] transition-colors placeholder:text-[#8A7060]/40"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[#8A7060] mb-2">
                      {t('formEmail')} *
                    </label>
                    <input
                      type="email" name="email" required value={form.email} onChange={handleChange}
                      className="w-full border border-[#C9943A]/25 bg-transparent px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C9943A] transition-colors placeholder:text-[#8A7060]/40"
                      placeholder="you@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[#8A7060] mb-2">
                      {t('formPhone')}
                    </label>
                    <input
                      type="tel" name="phone" value={form.phone} onChange={handleChange}
                      className="w-full border border-[#C9943A]/25 bg-transparent px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C9943A] transition-colors placeholder:text-[#8A7060]/40"
                      placeholder="+41 22 000 0000"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[#8A7060] mb-2">
                      {t('formGuests')} *
                    </label>
                    <select
                      name="guests" required value={form.guests} onChange={handleChange}
                      className="w-full border border-[#C9943A]/25 bg-[#FDF8F0] px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C9943A] transition-colors"
                    >
                      {[1,2,3,4,5,6,7,8].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                      <option value="9+">9+ Guests</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[#8A7060] mb-2">
                      {t('formDate')} *
                    </label>
                    <input
                      type="date" name="date" required value={form.date} onChange={handleChange}
                      className="w-full border border-[#C9943A]/25 bg-[#FDF8F0] px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C9943A] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[#8A7060] mb-2">
                      {t('formTime')} *
                    </label>
                    <select
                      name="time" required value={form.time} onChange={handleChange}
                      className="w-full border border-[#C9943A]/25 bg-[#FDF8F0] px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C9943A] transition-colors"
                    >
                      <option value="">— Select —</option>
                      {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[#8A7060] mb-2">
                    {t('formOccasion')}
                  </label>
                  <select
                    name="occasion" value={form.occasion} onChange={handleChange}
                    className="w-full border border-[#C9943A]/25 bg-[#FDF8F0] px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C9943A] transition-colors"
                  >
                    {occasions.map((o) => (
                      <option key={o} value={o}>{t(`occasions.${o}`)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[#8A7060] mb-2">
                    {t('formNotes')}
                  </label>
                  <textarea
                    name="notes" value={form.notes} onChange={handleChange} rows={4}
                    className="w-full border border-[#C9943A]/25 bg-transparent px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C9943A] transition-colors resize-none placeholder:text-[#8A7060]/40"
                    placeholder="Allergies, dietary restrictions, special requests…"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#8B2635] text-white text-xs tracking-[0.3em] uppercase hover:bg-[#6B1D28] transition-colors"
                >
                  {t('formSubmit')}
                </button>
                <p className="text-[11px] text-[#8A7060] text-center">{t('formDisclaimer')}</p>
              </form>
            )}
          </FadeUp>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          {/* OpenTable */}
          <FadeUp delay={0.1}>
            <div className="bg-[#2C1810] p-8 text-center">
              <p className="text-[#C9943A] text-xs tracking-[0.3em] uppercase mb-4">OpenTable</p>
              <p className="text-white/60 text-sm mb-6">
                Book instantly with real-time availability
              </p>
              <a
                href="https://www.opentable.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 border border-[#C9943A] text-[#C9943A] text-xs tracking-[0.25em] uppercase hover:bg-[#C9943A] hover:text-[#2C1810] transition-colors"
              >
                {t('bookViaCta')}
              </a>
            </div>
          </FadeUp>

          {/* Policy */}
          <FadeUp delay={0.15}>
            <div className="border border-[#C9943A]/20 p-8">
              <p className="text-[#2C1810] font-medium text-xs tracking-[0.25em] uppercase mb-5">
                {t('policyTitle')}
              </p>
              <ul className="space-y-3">
                {(t.raw('policyItems') as string[]).map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm text-[#8A7060] leading-relaxed">
                    <span className="text-[#C9943A] shrink-0 mt-0.5">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          {/* Private Dining */}
          <FadeUp delay={0.2}>
            <div className="bg-[#8B2635] p-8">
              <p className="text-[#E0B86A] text-xs tracking-[0.3em] uppercase mb-3">
                {t('privateDiningTitle')}
              </p>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                {t('privateDiningBody')}
              </p>
              <a
                href="mailto:events@singfu.ch"
                className="text-[#E0B86A] text-xs tracking-[0.2em] uppercase border-b border-[#E0B86A]/40 pb-0.5 hover:border-[#E0B86A] transition-colors"
              >
                {t('privateDiningCta')} →
              </a>
            </div>
          </FadeUp>
        </aside>
      </div>
    </>
  );
}
