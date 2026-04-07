'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { FadeUp, FadeIn, StaggerChildren, StaggerItem } from '@/components/Reveal';
import { IMAGES, img } from '@/lib/images';

type DishKey =
  | 'laksa' | 'chilliCrab' | 'charSiuFoie' | 'tofu'
  | 'chicken' | 'rendang' | 'lobster' | 'laksa_risotto'
  | 'pandan' | 'pavlova' | 'kaya';

const STARTERS: { key: DishKey; price: number; image: string }[] = [
  { key: 'laksa',       price: 28, image: IMAGES.tomatoSoup  },
  { key: 'tofu',        price: 42, image: IMAGES.darkPlate   },
  { key: 'chilliCrab',  price: 38, image: IMAGES.rendang     },
  { key: 'charSiuFoie', price: 45, image: IMAGES.asianPlatter},
];

const MAINS: { key: DishKey; price: number; image: string }[] = [
  { key: 'chicken',      price: 58, image: IMAGES.diningTable  },
  { key: 'laksa_risotto',price: 62, image: IMAGES.tomatoSoup   },
  { key: 'rendang',      price: 88, image: IMAGES.rendang      },
  { key: 'lobster',      price: 95, image: IMAGES.darkPlate    },
];

const DESSERTS: { key: DishKey; price: number; image: string }[] = [
  { key: 'kaya',    price: 18, image: IMAGES.asianPlatter },
  { key: 'pavlova', price: 20, image: IMAGES.darkPlate    },
  { key: 'pandan',  price: 22, image: IMAGES.tomatoSoup   },
];

const TASTING = [
  { labelKey: 'journey',   descKey: 'journeyDesc',   price: 165 },
  { labelKey: 'discovery', descKey: 'discoveryDesc', price: 195 },
  { labelKey: 'experience',descKey: 'experienceDesc',price: 210 },
] as const;

const WINE_PAIRING = [
  { label: 'Journey',    price: 85  },
  { label: 'Discovery',  price: 105 },
  { label: 'Experience', price: 120 },
];

export default function MenuPage() {
  const t   = useTranslations('menu');
  const [tab, setTab] = useState<'tasting' | 'alacarte'>('tasting');

  function DishCard({ dishKey, price, image }: { dishKey: DishKey; price: number; image: string }) {
    return (
      <div className="group flex flex-col sm:flex-row gap-5 py-6 border-b border-[#C9943A]/10 last:border-0">
        {/* Thumbnail */}
        <div className="relative w-full sm:w-24 h-40 sm:h-24 shrink-0 overflow-hidden">
          <Image
            src={img(image, { w: 300, h: 300 })}
            alt={t(`dishes.${dishKey}.name`)}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            sizes="96px"
          />
        </div>
        <div className="flex-1 flex flex-col sm:flex-row sm:items-start gap-2">
          <div className="flex-1">
            <h4 className="font-serif text-lg text-[#2C1810] mb-1 group-hover:text-[#8B2635] transition-colors">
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
      </div>
    );
  }

  return (
    <>
      {/* ── Header with background image ── */}
      <section className="relative pt-36 pb-24 px-6 overflow-hidden">
        <Image
          src={img(IMAGES.asianPlatter, { w: 1920, h: 600 })}
          alt="SingFu menu"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#2C1810]/80" />
        <FadeUp className="relative z-10 text-center">
          <p className="text-[#C9943A] text-xs tracking-[0.4em] uppercase mb-3">SingFu</p>
          <h1 className="font-serif text-white text-5xl sm:text-6xl mb-3">{t('pageTitle')}</h1>
          <p className="text-white/40 italic tracking-widest text-sm">{t('pageSub')}</p>
        </FadeUp>
      </section>

      {/* ── Tab bar ── */}
      <div className="sticky top-16 z-40 bg-[#FDF8F0] border-b border-[#C9943A]/20">
        <div className="max-w-4xl mx-auto px-6 flex">
          {(['tasting', 'alacarte'] as const).map((tk) => (
            <button
              key={tk}
              onClick={() => setTab(tk)}
              className={`flex-1 py-4 text-xs tracking-[0.25em] uppercase transition-colors ${
                tab === tk
                  ? 'text-[#8B2635] border-b-2 border-[#8B2635]'
                  : 'text-[#8A7060] hover:text-[#2C1810]'
              }`}
            >
              {t(tk === 'tasting' ? 'tabTasting' : 'tabAlaCarte')}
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

              {/* Tasting tiers with background images */}
              <StaggerChildren className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
                {TASTING.map(({ labelKey, descKey, price }, i) => {
                  const bgImages = [IMAGES.dimSum, IMAGES.diningTable, IMAGES.chefPlating];
                  return (
                    <StaggerItem key={labelKey}>
                      <div className="group relative overflow-hidden cursor-pointer">
                        <div className="relative aspect-[3/4]">
                          <Image
                            src={img(bgImages[i], { w: 600, h: 800 })}
                            alt={t(labelKey)}
                            fill
                            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width:640px) 100vw, 33vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/90 via-[#2C1810]/30 to-transparent" />
                        </div>
                        <div className="absolute bottom-0 inset-x-0 p-6 text-center">
                          <p className="font-serif text-white text-2xl mb-1">{t(labelKey)}</p>
                          <p className="text-white/50 text-xs tracking-widest uppercase mb-4">
                            {t(descKey)}
                          </p>
                          <p className="text-[#C9943A] text-2xl font-serif">CHF {price}</p>
                          <p className="text-white/40 text-xs mt-1">per person</p>
                        </div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerChildren>
            </FadeUp>

            {/* Wine pairing */}
            <FadeUp delay={0.1}>
              <div className="relative overflow-hidden">
                <Image
                  src={img(IMAGES.waterfrontTerrace, { w: 1200, h: 400 })}
                  alt="Wine pairing"
                  width={1200}
                  height={400}
                  className="w-full object-cover object-center h-32"
                />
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
                        <p className="text-[#C9943A] text-xl font-serif">CHF {price}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-white/30 text-xs mt-6">{t('winePairingNote')}</p>
                </div>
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
            {[
              { label: t('startersLabel'), range: 'CHF 28–45', items: STARTERS },
              { label: t('mainsLabel'),    range: 'CHF 58–95', items: MAINS    },
              { label: t('dessertsLabel'), range: 'CHF 18–22', items: DESSERTS },
            ].map(({ label, range, items }, si) => (
              <FadeUp key={label} delay={si * 0.1}>
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="font-serif text-3xl text-[#2C1810]">{label}</h2>
                  <div className="flex-1 h-px bg-[#C9943A]/20" />
                  <span className="text-[#C9943A] text-xs tracking-widest">{range}</span>
                </div>
                <div>
                  {items.map(({ key, price, image }) => (
                    <DishCard key={key} dishKey={key} price={price} image={image} />
                  ))}
                </div>
              </FadeUp>
            ))}

            <FadeUp delay={0.3}>
              <p className="text-xs text-[#8A7060] leading-relaxed border-l-2 border-[#C9943A]/40 pl-4">
                {t('dietaryNote')}
              </p>
            </FadeUp>
          </div>
        )}
      </div>

      {/* ── Reserve CTA with image ── */}
      <section className="relative py-24 px-6 text-center overflow-hidden">
        <Image
          src={img(IMAGES.genevaWaterfront, { w: 1920, h: 600 })}
          alt="Geneva"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#8B2635]/80" />
        <FadeUp className="relative z-10">
          <p className="text-[#E0B86A] text-xs tracking-[0.35em] uppercase mb-4">Geneva · 幸福</p>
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
