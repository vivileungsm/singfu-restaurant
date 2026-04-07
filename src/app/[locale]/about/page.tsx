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
  const t = await getTranslations({ locale, namespace: 'about' });
  return { title: t('pageTitle') };
}

const AWARDS = [
  { year: '2024', award: 'GaultMillau 17/20',       detail: 'Switzerland'                    },
  { year: '2024', award: 'Le Temps',                 detail: 'Best New Restaurant Geneva'     },
  { year: '2023', award: 'Condé Nast Traveller',     detail: 'Hot List — Europe'              },
  { year: '2023', award: 'Financial Times',           detail: 'Top Tables: Switzerland'       },
  { year: '2022', award: 'Bilanz Magazine',           detail: 'Restaurant of the Year — Nominee' },
];

export default function AboutPage() {
  const t = useTranslations('about');
  const philosophyItems = t.raw('philosophyItems') as { title: string; body: string }[];

  return (
    <>
      {/* ── Cinematic Header ── */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden flex items-end">
        <Image
          src={img(IMAGES.swissAlps, { w: 1920, h: 1080 })}
          alt="Swiss Alps — SingFu's home"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2C1810]/20 via-[#2C1810]/40 to-[#2C1810]/90" />
        <FadeUp className="relative z-10 w-full text-center pb-16 px-6">
          <p className="text-[#C9943A] text-xs tracking-[0.4em] uppercase mb-3">{t('pageSub')}</p>
          <h1 className="font-serif text-white text-5xl sm:text-7xl">{t('pageTitle')}</h1>
        </FadeUp>
      </section>

      {/* ── Chef Section ── */}
      <section className="py-28 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
          {/* Portrait */}
          <FadeIn className="lg:col-span-2">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={img(IMAGES.chefPlating, { w: 800, h: 1067 })}
                alt="Chef Wei Lin"
                fill
                className="object-cover object-center"
                sizes="(max-width:1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6">
                <p className="font-serif text-white text-xl mb-0.5">{t('chefTitle')}</p>
                <p className="text-[#C9943A] text-xs tracking-widest uppercase">{t('chefRole')}</p>
              </div>
            </div>
          </FadeIn>

          {/* Bio */}
          <div className="lg:col-span-3">
            <FadeUp>
              <p className="text-[#C9943A] text-xs tracking-[0.35em] uppercase mb-5">{t('chefTitle')}</p>
              <p className="text-[#8A7060] leading-relaxed text-[15px] mb-6">{t('chefBio1')}</p>
              <p className="text-[#8A7060] leading-relaxed text-[15px] mb-12">{t('chefBio2')}</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="border-l-2 border-[#8B2635] pl-6 mb-12">
                <p className="font-serif text-2xl text-[#2C1810] italic leading-snug">
                  "Food is memory. Every dish I make carries the smell of Tiong Bahru market and the rigour of a Lyon brigade."
                </p>
                <p className="text-[#8A7060] text-xs tracking-widest uppercase mt-4">— Chef Wei Lin</p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Geneva Full-Width ── */}
      <section className="relative h-[400px] overflow-hidden">
        <Image
          src={img(IMAGES.genevaWaterfront, { w: 1920, h: 700 })}
          alt="Geneva lakeside — home of SingFu"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#2C1810]/55" />
        <FadeUp className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10">
          <p className="text-[#C9943A] text-xs tracking-[0.45em] uppercase mb-4">Geneva, Switzerland</p>
          <p className="font-serif text-white text-3xl sm:text-4xl max-w-2xl leading-snug">
            {t('conceptBody')}
          </p>
        </FadeUp>
      </section>

      {/* ── Philosophy ── */}
      <section className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="mb-16 text-center">
            <p className="text-[#C9943A] text-xs tracking-[0.35em] uppercase mb-3">{t('philosophyTitle')}</p>
            <h2 className="font-serif text-4xl text-[#2C1810]">{t('philosophyTitle')}</h2>
          </FadeUp>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#C9943A]/20">
            {philosophyItems.map(({ title, body }, i) => (
              <StaggerItem key={i}>
                <div className={`p-10 ${i < 2 ? 'md:border-r border-[#C9943A]/20' : ''}`}>
                  <p className="font-serif text-[#C9943A] text-4xl mb-4">{String(i + 1).padStart(2, '0')}.</p>
                  <h3 className="font-serif text-xl text-[#2C1810] mb-4">{title}</h3>
                  <p className="text-sm text-[#8A7060] leading-relaxed">{body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ── Kitchen image strip ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 h-64">
        {[
          { src: IMAGES.dimSum,          alt: 'Dim sum, SingFu kitchen' },
          { src: IMAGES.rendang,         alt: 'Rendang preparation'     },
          { src: IMAGES.darkPlate,       alt: 'Plating at SingFu'       },
          { src: IMAGES.restaurantInterior, alt: 'SingFu dining room'   },
        ].map(({ src, alt }) => (
          <div key={alt} className="relative overflow-hidden group">
            <Image
              src={img(src, { w: 600, h: 500 })}
              alt={alt}
              fill
              className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width:768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-[#2C1810]/20 group-hover:bg-[#2C1810]/0 transition-colors duration-500" />
          </div>
        ))}
      </div>

      {/* ── Awards ── */}
      <section className="py-24 px-6 bg-[#FDF8F0] border-t border-[#C9943A]/15">
        <div className="max-w-4xl mx-auto">
          <FadeUp className="mb-12 text-center">
            <p className="text-[#C9943A] text-xs tracking-[0.35em] uppercase mb-3">{t('awardsTitle')}</p>
            <h2 className="font-serif text-4xl text-[#2C1810]">{t('awardsTitle')}</h2>
          </FadeUp>
          <StaggerChildren className="space-y-0">
            {AWARDS.map(({ year, award, detail }) => (
              <StaggerItem key={award}>
                <div className="flex items-center justify-between py-5 border-b border-[#C9943A]/15 gap-4">
                  <p className="text-xs text-[#C9943A] tracking-widest w-12 shrink-0">{year}</p>
                  <p className="font-serif text-lg text-[#2C1810] flex-1">{award}</p>
                  <p className="text-xs text-[#8A7060] tracking-widest text-right shrink-0">{detail}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 px-6 text-center overflow-hidden">
        <Image
          src={img(IMAGES.diningTable, { w: 1920, h: 600 })}
          alt="SingFu dining"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#8B2635]/85" />
        <FadeUp className="relative z-10">
          <p className="font-serif text-white text-3xl mb-8">Experience SingFu</p>
          <Link
            href="../reservations"
            className="inline-block px-8 py-4 border border-[#E0B86A] text-[#E0B86A] text-xs tracking-[0.25em] uppercase hover:bg-[#E0B86A] hover:text-[#8B2635] transition-colors"
          >
            Reserve Your Table
          </Link>
        </FadeUp>
      </section>
    </>
  );
}
