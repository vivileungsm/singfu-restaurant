import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import type { Metadata } from 'next';
import { FadeUp, FadeIn, StaggerChildren, StaggerItem } from '@/components/Reveal';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });
  return {
    title: `SingFu — ${t('heroTagline')}`,
  };
}

const FEATURED_DISHES = [
  {
    key: 'charSiuFoie',
    image: null,
    price: 'CHF 45',
  },
  {
    key: 'rendang',
    image: null,
    price: 'CHF 88',
  },
  {
    key: 'pandan',
    image: null,
    price: 'CHF 22',
  },
] as const;

const PRESS = [
  { outlet: 'Le Temps', quote: '★★★★★ — Une révélation gastronomique à Genève' },
  { outlet: 'GaultMillau', quote: '17 / 20 — Audacity and refinement in perfect measure' },
  { outlet: 'Condé Nast Traveller', quote: "One of Europe's most exciting new restaurants" },
];

export default function HomePage() {
  const t = useTranslations('home');
  const tm = useTranslations('menu');

  return (
    <>
      {/* ─── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-[#2C1810]">
        {/* Layered texture */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -45deg, #C9943A 0, #C9943A 1px, transparent 0, transparent 50%
            )`,
            backgroundSize: '20px 20px',
          }}
        />
        {/* Radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_40%,#1A0A04_100%)]" />
        {/* Gold glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,#8B263520_0%,transparent_70%)]" />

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

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-white/30 animate-pulse" />
        </div>
      </section>

      {/* ─── Story ─────────────────────────────────────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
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

          {/* Stats */}
          <StaggerChildren className="grid grid-cols-2 gap-5">
            {[
              { n: '5+', l: 'Years in Geneva' },
              { n: '幸福', l: 'Happiness, crafted daily' },
              { n: '17', l: 'GaultMillau points' },
              { n: '2', l: 'Worlds, one kitchen' },
            ].map(({ n, l }) => (
              <StaggerItem key={l}>
                <div className="border border-[#C9943A]/20 p-8 text-center hover:border-[#C9943A]/50 transition-colors">
                  <p className="font-serif text-3xl sm:text-4xl text-[#8B2635] mb-2">{n}</p>
                  <p className="text-[10px] text-[#8A7060] tracking-widest uppercase leading-relaxed">{l}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ─── Divider ───────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-10">
        <div className="h-px bg-[#C9943A]/15" />
      </div>

      {/* ─── Featured Dishes ───────────────────────────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="text-center mb-16">
            <p className="text-[#C9943A] text-xs tracking-[0.35em] uppercase mb-3">{t('featuredSub')}</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#2C1810]">{t('featuredTitle')}</h2>
          </FadeUp>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_DISHES.map(({ key, price }) => (
              <StaggerItem key={key}>
                <div className="group cursor-pointer">
                  {/* Image placeholder */}
                  <div className="aspect-[4/5] bg-[#2C1810] mb-6 overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-serif text-6xl text-[#C9943A]/20">幸</span>
                    </div>
                    <div className="absolute inset-0 bg-[#8B2635]/0 group-hover:bg-[#8B2635]/10 transition-colors duration-500" />
                  </div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9943A] mb-2">{price}</p>
                  <h3 className="font-serif text-xl text-[#2C1810] mb-2 group-hover:text-[#8B2635] transition-colors">
                    {tm(`dishes.${key}.name`)}
                  </h3>
                  <p className="text-sm text-[#8A7060] leading-relaxed">
                    {tm(`dishes.${key}.desc`)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>

          <FadeUp delay={0.2} className="text-center mt-14">
            <Link
              href="menu"
              className="inline-block px-8 py-4 border border-[#2C1810] text-[#2C1810] text-xs tracking-[0.25em] uppercase hover:bg-[#2C1810] hover:text-white transition-colors"
            >
              {t('heroMenuCta')}
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ─── Hours Banner ──────────────────────────────────────────────── */}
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

      {/* ─── Press ─────────────────────────────────────────────────────── */}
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
