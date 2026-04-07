'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useState } from 'react';
import { FadeUp, StaggerChildren, StaggerItem } from '@/components/Reveal';

type DishKey =
  | 'laksa' | 'chilliCrab' | 'charSiuFoie' | 'tofu'
  | 'chicken' | 'rendang' | 'lobster' | 'laksa_risotto'
  | 'pandan' | 'pavlova' | 'kaya';

const STARTERS: { key: DishKey; price: number }[] = [
  { key: 'laksa', price: 28 },
  { key: 'tofu', price: 42 },
  { key: 'chilliCrab', price: 38 },
  { key: 'charSiuFoie', price: 45 },
];

const MAINS: { key: DishKey; price: number }[] = [
  { key: 'chicken', price: 58 },
  { key: 'laksa_risotto', price: 62 },
  { key: 'rendang', price: 88 },
  { key: 'lobster', price: 95 },
];

const DESSERTS: { key: DishKey; price: number }[] = [
  { key: 'kaya', price: 18 },
  { key: 'pavlova', price: 20 },
  { key: 'pandan', price: 22 },
];

const TASTING = [
  { labelKey: 'journey', descKey: 'journeyDesc', price: 165 },
  { labelKey: 'discovery', descKey: 'discoveryDesc', price: 195 },
  { labelKey: 'experience', descKey: 'experienceDesc', price: 210 },
] as const;

const WINE_PAIRING = [
  { label: 'Journey', price: 85 },
  { label: 'Discovery', price: 105 },
  { label: 'Experience', price: 120 },
];

export default function MenuPage() {
  const t = useTranslations('menu');
  const [tab, setTab] = useState<'tasting' | 'alacarte'>('tasting');

  function DishRow({ dishKey, price }: { dishKey: DishKey; price: number }) {
    return (
      <div className="py-6 flex flex-col sm:flex-row sm:items-start gap-3 border-b border-[#C9943A]/10 last:border-0">
        <div className="flex-1">
          <h4 className="font-serif text-lg text-[#2C1810] mb-1">
            {t(`dishes.${dishKey}.name`)}
          </h4>
          <p className="text-sm text-[#8A7060] leading-relaxed">
            {t(`dishes.${dishKey}.desc`)}
          </p>
        </div>
        <p className="shrink-0 text-[#C9943A] font-medium text-sm sm:text-right">
          CHF {price}
        </p>
      </div>
    );
  }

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

      {/* Tab bar */}
      <div className="sticky top-16 z-40 bg-[#FDF8F0] border-b border-[#C9943A]/20">
        <div className="max-w-4xl mx-auto px-6 flex gap-0">
          {(['tasting', 'alacarte'] as const).map((t_key) => (
            <button
              key={t_key}
              onClick={() => setTab(t_key)}
              className={`flex-1 py-4 text-xs tracking-[0.25em] uppercase transition-colors ${
                tab === t_key
                  ? 'text-[#8B2635] border-b-2 border-[#8B2635]'
                  : 'text-[#8A7060] hover:text-[#2C1810]'
              }`}
            >
              {t(t_key === 'tasting' ? 'tabTasting' : 'tabAlaCarte')}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* ── Tasting Menu ── */}
        {tab === 'tasting' && (
          <div className="space-y-16">
            <FadeUp>
              <p className="text-[#8A7060] leading-relaxed text-sm mb-12 max-w-2xl">
                {t('tastingIntro')}
              </p>

              <StaggerChildren className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
                {TASTING.map(({ labelKey, descKey, price }) => (
                  <StaggerItem key={labelKey}>
                    <div className="border border-[#C9943A]/25 p-8 text-center hover:border-[#C9943A] transition-colors group">
                      <p className="font-serif text-3xl text-[#2C1810] mb-1 group-hover:text-[#8B2635] transition-colors">
                        {t(labelKey)}
                      </p>
                      <p className="text-xs text-[#8A7060] tracking-widest uppercase mb-6">
                        {t(descKey)}
                      </p>
                      <p className="text-[#C9943A] text-2xl font-medium">CHF {price}</p>
                      <p className="text-xs text-[#8A7060] mt-1">per person</p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerChildren>
            </FadeUp>

            {/* Wine pairing */}
            <FadeUp delay={0.1}>
              <div className="bg-[#2C1810] p-10">
                <p className="text-[#C9943A] text-xs tracking-[0.3em] uppercase mb-3">
                  {t('winePairingLabel')}
                </p>
                <p className="text-white/60 text-sm leading-relaxed mb-8">
                  {t('winePairingDesc')}
                </p>
                <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                  {WINE_PAIRING.map(({ label, price }) => (
                    <div key={label} className="text-center">
                      <p className="text-white text-xs tracking-widest uppercase mb-2">{label}</p>
                      <p className="text-[#C9943A] text-xl">CHF {price}</p>
                    </div>
                  ))}
                </div>
                <p className="text-white/30 text-xs mt-6">{t('winePairingNote')}</p>
              </div>
            </FadeUp>

            <FadeUp delay={0.15}>
              <p className="text-xs text-[#8A7060] leading-relaxed border-l-2 border-[#C9943A]/40 pl-4">
                {t('dietaryNote')}
              </p>
            </FadeUp>
          </div>
        )}

        {/* ── À la Carte ── */}
        {tab === 'alacarte' && (
          <div className="space-y-16">
            {/* Starters */}
            <FadeUp>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="font-serif text-3xl text-[#2C1810]">{t('startersLabel')}</h2>
                <div className="flex-1 h-px bg-[#C9943A]/20" />
                <span className="text-[#C9943A] text-xs tracking-widest">CHF 28–45</span>
              </div>
              <div>
                {STARTERS.map(({ key, price }) => (
                  <DishRow key={key} dishKey={key} price={price} />
                ))}
              </div>
            </FadeUp>

            {/* Mains */}
            <FadeUp delay={0.1}>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="font-serif text-3xl text-[#2C1810]">{t('mainsLabel')}</h2>
                <div className="flex-1 h-px bg-[#C9943A]/20" />
                <span className="text-[#C9943A] text-xs tracking-widest">CHF 58–95</span>
              </div>
              <div>
                {MAINS.map(({ key, price }) => (
                  <DishRow key={key} dishKey={key} price={price} />
                ))}
              </div>
            </FadeUp>

            {/* Desserts */}
            <FadeUp delay={0.2}>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="font-serif text-3xl text-[#2C1810]">{t('dessertsLabel')}</h2>
                <div className="flex-1 h-px bg-[#C9943A]/20" />
                <span className="text-[#C9943A] text-xs tracking-widest">CHF 18–22</span>
              </div>
              <div>
                {DESSERTS.map(({ key, price }) => (
                  <DishRow key={key} dishKey={key} price={price} />
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.25}>
              <p className="text-xs text-[#8A7060] leading-relaxed border-l-2 border-[#C9943A]/40 pl-4">
                {t('dietaryNote')}
              </p>
            </FadeUp>
          </div>
        )}
      </div>

      {/* Reserve CTA */}
      <section className="bg-[#8B2635] py-16 px-6 text-center">
        <FadeUp>
          <p className="text-[#E0B86A] text-xs tracking-[0.35em] uppercase mb-4">SingFu</p>
          <h2 className="font-serif text-white text-3xl mb-8">Secure Your Table</h2>
          <Link
            href="../reservations"
            className="inline-block px-8 py-4 border border-[#E0B86A] text-[#E0B86A] text-xs tracking-[0.25em] uppercase hover:bg-[#E0B86A] hover:text-[#8B2635] transition-colors"
          >
            Reserve Now
          </Link>
        </FadeUp>
      </section>
    </>
  );
}
