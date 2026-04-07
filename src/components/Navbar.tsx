'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { key: 'menu', href: '/menu' },
  { key: 'about', href: '/about' },
  { key: 'reservations', href: '/reservations' },
  { key: 'contact', href: '/contact' },
] as const;

export default function Navbar({ locale }: { locale: string }) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  function toggleLocale() {
    const next = locale === 'en' ? 'fr' : 'en';
    // Replace the locale segment in the pathname
    const withoutLocale = pathname.replace(/^\/(en|fr)/, '') || '/';
    router.push(`/${next}${withoutLocale}`);
  }

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  const navBg = scrolled || !isHome
    ? 'bg-[#2C1810]/95 backdrop-blur-sm'
    : 'bg-transparent';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${navBg}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-18 py-4">
        {/* Logo */}
        <Link
          href={`/${locale}`}
          className="flex items-baseline gap-3 group"
        >
          <span className="text-[#C9943A] font-serif text-2xl tracking-widest group-hover:text-[#E0B86A] transition-colors">
            幸福
          </span>
          <span className="text-white text-sm font-light tracking-[0.35em] uppercase">
            SingFu
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(({ key, href }) => {
            const fullHref = `/${locale}${href}`;
            const active = pathname === fullHref || pathname.startsWith(fullHref + '/');
            return (
              <Link
                key={key}
                href={fullHref}
                className={`text-xs tracking-[0.2em] uppercase transition-colors ${
                  active ? 'text-[#C9943A]' : 'text-white/70 hover:text-white'
                }`}
              >
                {t(key as keyof typeof t)}
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-5">
          <button
            onClick={toggleLocale}
            className="text-xs tracking-[0.2em] uppercase text-white/50 hover:text-[#C9943A] transition-colors"
            aria-label="Switch language"
          >
            {t('lang')}
          </button>
          <Link
            href={`/${locale}/reservations`}
            className="px-5 py-2.5 border border-[#C9943A] text-[#C9943A] text-xs tracking-[0.2em] uppercase hover:bg-[#C9943A] hover:text-[#2C1810] transition-colors"
          >
            {t('bookTable')}
          </Link>
        </div>

        {/* Mobile: lang toggle + hamburger */}
        <div className="flex lg:hidden items-center gap-4">
          <button
            onClick={toggleLocale}
            className="text-xs tracking-widest uppercase text-white/50 hover:text-[#C9943A] transition-colors"
          >
            {t('lang')}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="text-white p-1 flex flex-col gap-1.5"
            aria-label="Toggle menu"
          >
            <span className={`block h-px w-6 bg-white transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-px w-6 bg-white transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-px w-6 bg-white transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="lg:hidden bg-[#2C1810] border-t border-white/10 px-6 py-6 flex flex-col gap-5">
          {NAV_LINKS.map(({ key, href }) => (
            <Link
              key={key}
              href={`/${locale}${href}`}
              onClick={() => setOpen(false)}
              className="text-xs tracking-[0.2em] uppercase text-white/70 hover:text-[#C9943A] transition-colors"
            >
              {t(key as keyof typeof t)}
            </Link>
          ))}
          <Link
            href={`/${locale}/reservations`}
            onClick={() => setOpen(false)}
            className="mt-2 inline-block px-5 py-3 border border-[#C9943A] text-[#C9943A] text-xs tracking-[0.2em] uppercase text-center"
          >
            {t('bookTable')}
          </Link>
        </nav>
      )}
    </header>
  );
}
