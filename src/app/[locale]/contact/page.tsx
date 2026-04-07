import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { FadeUp, FadeIn, StaggerChildren, StaggerItem } from '@/components/Reveal';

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
      {/* Header */}
      <section className="pt-36 pb-20 px-6 bg-[#2C1810] text-center">
        <FadeUp>
          <p className="text-[#C9943A] text-xs tracking-[0.4em] uppercase mb-3">{t('pageSub')}</p>
          <h1 className="font-serif text-white text-5xl sm:text-6xl">{t('pageTitle')}</h1>
        </FadeUp>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: info */}
        <div className="space-y-12">
          {/* Address */}
          <FadeUp>
            <p className="text-[#C9943A] text-[10px] tracking-[0.35em] uppercase mb-4">
              {t('addressTitle')}
            </p>
            <address className="not-italic">
              <p className="font-serif text-2xl text-[#2C1810] mb-1">{t('address1')}</p>
              <p className="font-serif text-2xl text-[#2C1810]">{t('address2')}</p>
            </address>
          </FadeUp>

          {/* Hours */}
          <FadeUp delay={0.1}>
            <p className="text-[#C9943A] text-[10px] tracking-[0.35em] uppercase mb-5">
              {t('hoursTitle')}
            </p>
            <div className="space-y-4">
              <div className="flex justify-between items-baseline border-b border-[#C9943A]/15 pb-4">
                <p className="text-sm text-[#8A7060] uppercase tracking-widest">{t('lunch')}</p>
                <p className="text-sm text-[#2C1810] font-medium">{t('lunchHours')}</p>
              </div>
              <div className="flex justify-between items-baseline border-b border-[#C9943A]/15 pb-4">
                <p className="text-sm text-[#8A7060] uppercase tracking-widest">{t('dinner')}</p>
                <p className="text-sm text-[#2C1810] font-medium">{t('dinnerHours')}</p>
              </div>
              <p className="text-xs text-[#8A7060] tracking-wide">{t('closedNote')}</p>
            </div>
          </FadeUp>

          {/* Contact */}
          <FadeUp delay={0.15}>
            <p className="text-[#C9943A] text-[10px] tracking-[0.35em] uppercase mb-5">
              {t('contactTitle')}
            </p>
            <div className="space-y-3 text-sm">
              <p>
                <a href={`tel:${t('phone').replace(/\s/g,'')}`}
                  className="text-[#2C1810] hover:text-[#8B2635] transition-colors link-hover">
                  {t('phone')}
                </a>
              </p>
              <p>
                <a href={`mailto:${t('email')}`}
                  className="text-[#2C1810] hover:text-[#8B2635] transition-colors link-hover">
                  {t('email')}
                </a>
              </p>
              <p className="flex gap-3 text-[#8A7060]">
                <a href={`mailto:${t('eventsEmail')}`}
                  className="hover:text-[#8B2635] transition-colors link-hover">
                  {t('eventsEmail')}
                </a>
                <span>—</span>
                <span>{t('eventsLabel')}</span>
              </p>
              <p className="flex gap-3 text-[#8A7060]">
                <a href={`mailto:${t('pressEmail')}`}
                  className="hover:text-[#8B2635] transition-colors link-hover">
                  {t('pressEmail')}
                </a>
                <span>—</span>
                <span>{t('pressLabel')}</span>
              </p>
            </div>
          </FadeUp>

          {/* Transport */}
          <FadeUp delay={0.2}>
            <p className="text-[#C9943A] text-[10px] tracking-[0.35em] uppercase mb-5">
              {t('transportTitle')}
            </p>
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

        {/* Right: map */}
        <FadeIn delay={0.2} className="flex flex-col gap-6">
          {/* Google Maps embed */}
          <div className="w-full aspect-square bg-[#2C1810] overflow-hidden relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2761.1!2d6.149!3d46.203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c64f9ecb0a2f5%3A0x0!2sRue+du+Rh%C3%B4ne%2C+Geneva%2C+Switzerland!5e0!3m2!1sen!2sch!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.8) sepia(0.3) contrast(1.1)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            />
          </div>

          <a
            href="https://maps.google.com/?q=15+Rue+du+Rhone+Geneva+Switzerland"
            target="_blank"
            rel="noopener noreferrer"
            className="text-center py-3 border border-[#C9943A]/30 text-[#C9943A] text-xs tracking-[0.25em] uppercase hover:bg-[#C9943A] hover:text-[#2C1810] transition-colors"
          >
            {t('mapPlaceholder')} ↗
          </a>

          {/* Social */}
          <div className="border border-[#C9943A]/20 p-8">
            <p className="text-[#2C1810] text-[10px] tracking-[0.35em] uppercase mb-5">Follow SingFu</p>
            <div className="flex gap-6 text-sm text-[#8A7060]">
              <a href="#" className="hover:text-[#8B2635] transition-colors">Instagram</a>
              <a href="#" className="hover:text-[#8B2635] transition-colors">Facebook</a>
              <a href="#" className="hover:text-[#8B2635] transition-colors">LinkedIn</a>
            </div>
          </div>
        </FadeIn>
      </div>
    </>
  );
}
