import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import type { Metadata } from 'next';
import { FadeUp, FadeIn } from '@/components/Reveal';
import { IMAGES, img } from '@/lib/images';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return { title: t('pageTitle') };
}

export default function ContactPage() {
  const t = useTranslations('contact');

  return (
    <>
      {/* ── Cinematic Header — Geneva waterfront ── */}
      <section className="relative h-[65vh] min-h-[480px] overflow-hidden flex items-end">
        <Image
          src={img(IMAGES.genevaWaterfront, { w: 1920, h: 1080 })}
          alt="Geneva waterfront — SingFu location"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#2C1810]/30 to-[#2C1810]/90" />
        <FadeUp className="relative z-10 w-full pb-16 px-6 lg:px-16 max-w-7xl mx-auto">
          <p className="text-[#C9943A] text-xs tracking-[0.4em] uppercase mb-3">{t('pageSub')}</p>
          <h1 className="font-serif text-white text-5xl sm:text-6xl mb-4">{t('pageTitle')}</h1>
          <p className="text-white/60 text-sm">{t('address1')}, {t('address2')}</p>
        </FadeUp>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-20 grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* ── Left: Info ── */}
        <div className="space-y-14">
          {/* Address */}
          <FadeUp>
            <p className="text-[#C9943A] text-[10px] tracking-[0.35em] uppercase mb-4">{t('addressTitle')}</p>
            <address className="not-italic">
              <p className="font-serif text-2xl text-[#2C1810] mb-1">{t('address1')}</p>
              <p className="font-serif text-2xl text-[#2C1810]">{t('address2')}</p>
            </address>
          </FadeUp>

          {/* Hours */}
          <FadeUp delay={0.05}>
            <p className="text-[#C9943A] text-[10px] tracking-[0.35em] uppercase mb-5">{t('hoursTitle')}</p>
            <div className="space-y-4">
              {[
                { label: t('lunch'),  hours: t('lunchHours')  },
                { label: t('dinner'), hours: t('dinnerHours') },
              ].map(({ label, hours }) => (
                <div key={label} className="flex justify-between items-baseline border-b border-[#C9943A]/15 pb-4">
                  <p className="text-sm text-[#8A7060] uppercase tracking-widest">{label}</p>
                  <p className="text-sm text-[#2C1810] font-medium">{hours}</p>
                </div>
              ))}
              <p className="text-xs text-[#8A7060] tracking-wide">{t('closedNote')}</p>
            </div>
          </FadeUp>

          {/* Contact */}
          <FadeUp delay={0.1}>
            <p className="text-[#C9943A] text-[10px] tracking-[0.35em] uppercase mb-5">{t('contactTitle')}</p>
            <div className="space-y-3 text-sm">
              <p>
                <a href={`tel:${t('phone').replace(/\s/g,'')}`} className="text-[#2C1810] hover:text-[#8B2635] transition-colors link-hover">
                  {t('phone')}
                </a>
              </p>
              <p>
                <a href={`mailto:${t('email')}`} className="text-[#2C1810] hover:text-[#8B2635] transition-colors link-hover">
                  {t('email')}
                </a>
              </p>
              <div className="flex gap-3 text-[#8A7060] flex-wrap">
                <a href={`mailto:${t('eventsEmail')}`} className="hover:text-[#8B2635] transition-colors link-hover">{t('eventsEmail')}</a>
                <span>—</span>
                <span>{t('eventsLabel')}</span>
              </div>
              <div className="flex gap-3 text-[#8A7060] flex-wrap">
                <a href={`mailto:${t('pressEmail')}`} className="hover:text-[#8B2635] transition-colors link-hover">{t('pressEmail')}</a>
                <span>—</span>
                <span>{t('pressLabel')}</span>
              </div>
            </div>
          </FadeUp>

          {/* Transport */}
          <FadeUp delay={0.15}>
            <p className="text-[#C9943A] text-[10px] tracking-[0.35em] uppercase mb-5">{t('transportTitle')}</p>
            <ul className="space-y-3">
              {(t.raw('transportItems') as string[]).map((item, i) => (
                <li key={i} className="flex gap-3 text-sm text-[#8A7060] leading-relaxed">
                  <span className="text-[#C9943A] shrink-0">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>

        {/* ── Right: Map + images ── */}
        <div className="space-y-6">
          <FadeIn delay={0.1}>
            {/* Map embed */}
            <div className="w-full aspect-[4/3] overflow-hidden relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2761.4!2d6.1497!3d46.2040!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c64f6c0c0c0c0%3A0x0!2sRue+du+Rh%C3%B4ne+15%2C+1204+Gen%C3%A8ve!5e0!3m2!1sen!2sch!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(1.1) saturate(0.8)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </div>

            <a
              href="https://maps.google.com/?q=15+Rue+du+Rhone+1204+Geneva+Switzerland"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center py-3 border border-[#C9943A]/30 text-[#C9943A] text-xs tracking-[0.25em] uppercase hover:bg-[#C9943A] hover:text-[#2C1810] transition-colors"
            >
              {t('mapPlaceholder')} ↗
            </a>
          </FadeIn>

          {/* Geneva ambiance images */}
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-square overflow-hidden group">
                <Image
                  src={img(IMAGES.waterfrontTerrace, { w: 500, h: 500 })}
                  alt="SingFu terrace view"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width:1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-[#2C1810]/20" />
                <p className="absolute bottom-3 left-3 text-white text-[10px] tracking-widest uppercase">
                  The Terrace
                </p>
              </div>
              <div className="relative aspect-square overflow-hidden group">
                <Image
                  src={img(IMAGES.swissAlps, { w: 500, h: 500 })}
                  alt="Alpine backdrop — Geneva"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width:1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-[#2C1810]/20" />
                <p className="absolute bottom-3 left-3 text-white text-[10px] tracking-widest uppercase">
                  The Alps
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Social */}
          <FadeIn delay={0.25}>
            <div className="border border-[#C9943A]/20 p-7">
              <p className="text-[#2C1810] text-[10px] tracking-[0.35em] uppercase mb-5">Follow SingFu</p>
              <div className="flex gap-8 text-sm text-[#8A7060]">
                <a href="#" className="hover:text-[#8B2635] transition-colors link-hover">Instagram</a>
                <a href="#" className="hover:text-[#8B2635] transition-colors link-hover">Facebook</a>
                <a href="#" className="hover:text-[#8B2635] transition-colors link-hover">LinkedIn</a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </>
  );
}
