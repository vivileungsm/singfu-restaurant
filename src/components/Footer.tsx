import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  return (
    <footer className="bg-[#2C1810] text-white/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-[#C9943A] font-serif text-xl tracking-widest">幸福</span>
            <span className="text-white text-sm font-light tracking-[0.35em] uppercase">SingFu</span>
          </div>
          <p className="text-sm leading-relaxed">{t('tagline')}</p>
        </div>

        {/* Nav */}
        <div>
          <p className="text-white text-xs tracking-[0.25em] uppercase mb-5">Navigation</p>
          <ul className="space-y-3 text-sm">
            {(['menu', 'about', 'reservations', 'contact'] as const).map((key) => (
              <li key={key}>
                <Link
                  href={`#`}
                  className="hover:text-[#C9943A] transition-colors link-hover"
                >
                  {nav(key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-white text-xs tracking-[0.25em] uppercase mb-5">Contact</p>
          <address className="text-sm not-italic space-y-2 leading-relaxed">
            <p className="text-white/70">15 Rue du Rhône<br />1204 Geneva, Switzerland</p>
            <p className="mt-3">
              <a href="tel:+41225550188" className="hover:text-[#C9943A] transition-colors">
                +41 22 555 0188
              </a>
            </p>
            <p>
              <a href="mailto:hello@singfu.ch" className="hover:text-[#C9943A] transition-colors">
                hello@singfu.ch
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <p>{t('copyright', { year: new Date().getFullYear() })}</p>
          <p className="text-white/20">{t('madeIn')}</p>
        </div>
      </div>
    </footer>
  );
}
