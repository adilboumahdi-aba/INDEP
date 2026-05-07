'use client';

import { useEffect, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';

const LOCALES = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
];

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/services', label: t('services') },
    { href: '/about', label: t('about') },
    { href: '/references', label: t('references') },
    { href: '/contact', label: t('contact') },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-teal-darker/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-start select-none leading-none group">
          <div className="flex items-baseline">
            <span className="font-display font-black text-white text-2xl tracking-tight group-hover:text-white/90 transition-colors" style={{letterSpacing:'-0.03em'}}>IN</span>
            <span className="font-display font-black text-white/50 text-2xl tracking-tight group-hover:text-white/40 transition-colors" style={{letterSpacing:'-0.03em'}}>DEP</span>
          </div>
          <div className="w-full h-px bg-white/50 my-0.5" />
          <span className="font-sans font-light text-white/70 text-[7px] uppercase tracking-widest whitespace-nowrap">
            Ingénieurie · Développement · Conseil
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? 'text-white border-b border-white/70 pb-0.5'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Lang switcher + CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-1">
            {LOCALES.map((loc) => (
              <button
                key={loc.code}
                onClick={() => router.replace(pathname, { locale: loc.code })}
                className={`text-xs font-medium px-2 py-1 rounded transition-colors ${
                  locale === loc.code
                    ? 'text-white bg-white/20'
                    : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {loc.label}
              </button>
            ))}
          </div>
          <Link
            href="/contact"
            className="bg-white text-teal-dark text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-white/90 transition-colors"
          >
            {t('cta')}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <div className={`w-6 h-0.5 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-6 h-0.5 bg-white my-1.5 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-teal-darker/98 backdrop-blur-sm border-t border-white/10 px-6 py-6">
          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`text-base font-medium transition-colors ${
                  isActive(link.href) ? 'text-white' : 'text-white/70'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center gap-1">
              {LOCALES.map((loc) => (
                <button
                  key={loc.code}
                  onClick={() => {
                    router.replace(pathname, { locale: loc.code });
                    setMenuOpen(false);
                  }}
                  className={`text-xs font-medium px-2 py-1 rounded ${
                    locale === loc.code ? 'text-white bg-white/20' : 'text-white/60'
                  }`}
                >
                  {loc.label}
                </button>
              ))}
            </div>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="bg-white text-teal-dark text-sm font-semibold px-5 py-2.5 rounded-full"
            >
              {t('cta')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
