import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');
  const year = new Date().getFullYear();

  return (
    <footer className="bg-teal-darker text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex flex-col items-start select-none leading-none mb-4">
              <div className="flex items-baseline">
                <span className="font-display font-black text-white text-3xl" style={{ letterSpacing: '-0.03em' }}>IN</span>
                <span className="font-display font-black text-white/45 text-3xl" style={{ letterSpacing: '-0.03em' }}>DEP</span>
              </div>
              <div className="w-full h-px bg-white/40 my-1" />
              <span className="font-sans font-light text-white/60 text-[7px] uppercase tracking-widest whitespace-nowrap">
                Ingénieurie, Développement, Conseil
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">{t('tagline')}</p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white/90 mb-4 uppercase text-xs tracking-widest">
              {t('services')}
            </h3>
            <ul className="space-y-2.5">
              {['Ingénieurie', 'Développement', 'Conseil', 'BIM & Digital'].map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-white/55 hover:text-white text-sm transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white/90 mb-4 uppercase text-xs tracking-widest">
              {t('company')}
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: '/about', label: nav('about') },
                { href: '/references', label: nav('references') },
                { href: '/contact', label: nav('contact') },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/55 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/45 text-sm">
            © {year} INDEP. {t('rights')}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/legal" className="text-white/45 hover:text-white/70 text-xs transition-colors">
              {t('legal')}
            </Link>
            <Link href="/privacy" className="text-white/45 hover:text-white/70 text-xs transition-colors">
              {t('privacy')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
