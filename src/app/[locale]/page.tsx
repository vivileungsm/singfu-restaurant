import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { FadeUp, FadeIn, StaggerChildren, StaggerItem } from '@/components/Reveal';
import { IMAGES, img } from '@/lib/images';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });
  return { title: `SingFu — ${t('heroTagline')}` };
}

const FEATURED = [
  {
    key:   'charSiuFoie' as const,
    price: 'CHF 45',
    src:   IMAGES.darkPlate,
    tag:   'Signature',
  },
  {
    key:   'rendang' as const,
    price: 'CHF 88',
    src:   IMAGES.rendang,
    tag:   "Chef's Choice",
  },
  {
    key:   'dimSum' as const,
    price: 'CHF 18–28',
    src:   IMAGES.dimSum,
    tag:   'Weekend',
  },
] as const;

const PRESS = [
  { outlet: 'Le Temps',            quote: '★★★★★ — Une révélation gastronomique à Genève' },
  { outlet: 'GaultMillau',         quote: '17 / 20 — Audacity and refinement in perfect measure' },
  { outlet: 'Condé Nast Traveller',quote: "One of Europe's most exciting new restaurants" },
];

export default function HomePage() {
  const t  = useTranslations('home');
  const tm = useTranslations('menu');

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
        {/* Background photo */}
        <Image
          src={img(IMAGES.restaurantInterior, { w: 1920, h: 1080 })}
          alt="SingFu dining room"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Layered overlays */}
        <div className="absolute inset-0 bg-[#2C1810]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_30%,#1A0A04_100%)]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `repeating-linear-gradient(-45deg,#C9943A 0,#C9943A 1px,transparent 0,transparent 50%)`,
            backgroundSize: '20px 20px',
          }}
        />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <FadeIn delay={0.1}>
            <p className="text-[#C9943A] text-xs tracking-[0.45em] uppercase mb-8">
              Genève · 幸福 · Singapore
            </p>
          </FadeIn>
          <FadeUp delay={0.25} y={30}>
            <h1 className="font-serif text-white text-5xl sm:text-7xl lg:text-8xl leading-none tracking-tight mb-6">
              {t('heroTagline')}
            </h1>
          </FadeUp>
          <FadeUp delay={0.4} y={20}>
            <p className="text-white/50 text-base sm:text-lg tracking-widest italic mb-12">
              {t('heroSub')}
            </p>
          </FadeUp>
          <FadeUp delay={0.55} y={16}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="reservations"
                className="px-8 py-4 bg-[#C9943A] text-[#2C1810] text-xs font-semibold tracking-[0.25em] uppercase hover:bg-[#E0B86A] transition-colors"
              >
                {t('heroCta')}
              </Link>
              <Link
                href="menu"
                className="px-8 py-4 border border-white/30 text-white text-xs tracking-[0.25em] uppercase hover:border-white/70 transition-colors"
              >
                {t('heroMenuCta')}
              </Link>
            </div>
          </FadeUp>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-white/30 animate-pulse" />
        </div>
      </section>

      {/* ── Geneva Location Strip ─────────────────────────────────────────── */}
      <section className="relative h-[380px] overflow-hidden">
        <Image
          src={img(IMAGES.genevaWaterfront, { w: 1920, h: 600 })}
          alt="Geneva lakeside"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#2C1810]/55" />
        <FadeUp className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10">
          <p className="text-[#C9943A] text-xs tracking-[0.45em] uppercase mb-4">
            15 Rue du Rhône
          </p>
          <h2 className="font-serif text-white text-4xl sm:text-5xl mb-3">
            Geneva, Switzerland
          </h2>
          <p className="text-white/60 text-sm tracking-widest">
            In the heart of the city, steps from the lake
          </p>
        </FadeUp>
      </section>

      {/* ── Story ─────────────────────────────────────────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <p className="text-[#C9943A] text-xs tracking-[0.35em] uppercase mb-5">SingFu</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#2C1810] leading-snug mb-8">
              {t('storyTitle')}
            </h2>
            <p className="text-[#8A7060] leading-relaxed text-[15px] mb-8 max-w-lg">
              {t('storyBody')}
            </p>
            <Link
              href="about"
              className="inline-flex items-center gap-3 text-xs tracking-[0.25em] uppercase text-[#8B2635] hover:text-[#C9943A] transition-colors group"
            >
              {t('storyCta')}
              <span className="w-8 h-px bg-current transition-all group-hover:w-12" />
            </Link>
          </FadeUp>

          {/* Chef image */}
          <FadeIn delay={0.15}>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={img(IMAGES.chefPlating, { w: 900, h: 1100 })}
                alt="Chef Wei Lin at work"
                fill
                className="object-cover object-center"
                sizes="(max-width:1024px) 100vw, 50vw"
              />
              <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-[#2C1810]/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[#C9943A] text-xs tracking-widest uppercase mb-1">Chef & Founder</p>
                <p className="font-serif text-white text-xl">Chef Wei Lin</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Featured Dishes ───────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-[#2C1810]">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="text-center mb-16">
            <p className="text-[#C9943A] text-xs tracking-[0.35em] uppercase mb-3">{t('featuredSub')}</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-white">{t('featuredTitle')}</h2>
          </FadeUp>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED.map(({ key, price, src, tag }) => (
              <StaggerItem key={key}>
                <div className="group cursor-pointer">
                  <div className="relative aspect-[4/5] overflow-hidden mb-5">
                    <Image
                      src={img(src, { w: 800, h: 1000 })}
                      alt={tm(`dishes.${key}.name`)}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width:768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/80 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#8B2635] text-white text-[10px] tracking-widest uppercase">
                      {tag}
                    </span>
                    <p className="absolute bottom-4 right-4 text-[#C9943A] font-serif text-xl">{price}</p>
                  </div>
                  <h3 className="font-serif text-white text-xl mb-2 group-hover:text-[#C9943A] transition-colors">
                    {tm(`dishes.${key}.name`)}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {tm(`dishes.${key}.desc`)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>

          <FadeUp delay={0.2} className="text-center mt-14">
            <Link
              href="menu"
              className="inline-block px-8 py-4 border border-[#C9943A]/40 text-[#C9943A] text-xs tracking-[0.25em] uppercase hover:bg-[#C9943A] hover:text-[#2C1810] transition-colors"
            >
              {t('heroMenuCta')}
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── Geneva Dual-Image Banner ──────────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        {/* Left: Swiss Alps */}
        <div className="relative h-[420px] overflow-hidden group">
          <Image
            src={img(IMAGES.swissAlps, { w: 960, h: 840 })}
            alt="Swiss Alps — Geneva region"
            fill
            className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
            sizes="(max-width:768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-[#2C1810]/40" />
          <div className="absolute inset-0 flex flex-col justify-end p-10">
            <p className="text-[#C9943A] text-xs tracking-[0.35em] uppercase mb-2">The Setting</p>
            <p className="font-serif text-white text-2xl leading-snug">
              At the foot of<br />the Alps
            </p>
          </div>
        </div>

        {/* Right: Waterfront terrace */}
        <div className="relative h-[420px] overflow-hidden group">
          <Image
            src={img(IMAGES.waterfrontTerrace, { w: 960, h: 840 })}
            alt="Lakeside terrace dining, Geneva"
            fill
            className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
            sizes="(max-width:768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-[#2C1810]/40" />
          <div className="absolute inset-0 flex flex-col justify-end p-10">
            <p className="text-[#C9943A] text-xs tracking-[0.35em] uppercase mb-2">The Experience</p>
            <p className="font-serif text-white text-2xl leading-snug">
              Dining where<br />East meets lake
            </p>
          </div>
        </div>
      </section>

      {/* ── Hours Banner ──────────────────────────────────────────────────── */}
      <section className="bg-[#8B2635] py-20 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 text-white">
          <FadeUp>
            <p className="text-[#E0B86A] text-xs tracking-[0.35em] uppercase mb-2">{t('hoursTitle')}</p>
            <div className="space-y-1">
              <p className="font-serif text-2xl">{t('lunchLabel')}</p>
              <p className="text-white/70 text-sm">{t('lunchHours')}</p>
            </div>
          </FadeUp>
          <div className="hidden md:block w-px h-16 bg-white/20" />
          <FadeUp delay={0.1}>
            <div className="space-y-1">
              <p className="font-serif text-2xl">{t('dinnerLabel')}</p>
              <p className="text-white/70 text-sm">{t('dinnerHours')}</p>
            </div>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div>
              <p className="text-white/40 text-xs mb-5">{t('closedNote')}</p>
              <Link
                href="reservations"
                className="block px-7 py-4 border border-[#E0B86A] text-[#E0B86A] text-xs tracking-[0.25em] uppercase hover:bg-[#E0B86A] hover:text-[#8B2635] transition-colors text-center"
              >
                {t('reserveCta')}
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Dining Table Full-Width Image ─────────────────────────────────── */}
      <section className="relative h-[500px] overflow-hidden">
        <Image
          src={img(IMAGES.diningTable, { w: 1920, h: 800 })}
          alt="Fine dining at SingFu"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#2C1810]/50" />
        <FadeUp className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10">
          <p className="font-serif text-white text-4xl sm:text-5xl mb-6 max-w-2xl leading-snug">
            "Every plate is a negotiation<br className="hidden sm:block" /> between two worlds."
          </p>
          <p className="text-[#C9943A] text-xs tracking-[0.35em] uppercase">— Chef Wei Lin</p>
        </FadeUp>
      </section>

      {/* ── Press ─────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-[#FDF8F0]">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="text-center mb-14">
            <p className="text-[#C9943A] text-xs tracking-[0.35em] uppercase">{t('pressTitle')}</p>
          </FadeUp>
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#C9943A]/15">
            {PRESS.map(({ outlet, quote }) => (
              <StaggerItem key={outlet}>
                <div className="bg-[#FDF8F0] p-10 text-center">
                  <p className="text-[#C9943A] font-serif text-4xl mb-5 leading-none">"</p>
                  <p className="text-sm text-[#8A7060] italic leading-relaxed mb-6">{quote}</p>
                  <p className="text-xs tracking-[0.3em] uppercase text-[#2C1810] font-medium">{outlet}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>
    </>
  );
}
