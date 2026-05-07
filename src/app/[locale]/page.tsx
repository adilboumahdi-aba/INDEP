import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

const SERVICES = [
  {
    key: 'engineering',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
  },
  {
    key: 'development',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
  },
  {
    key: 'consulting',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
  },
  {
    key: 'bim',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
    ),
  },
];

const STATS = [
  { value: '20+', key: 'years' },
  { value: '600+', key: 'projects' },
  { value: '80+', key: 'clients' },
  { value: '18', key: 'experts' },
];

const WHY = ['independence', 'precision', 'innovation', 'commitment'] as const;
type WhyKey = (typeof WHY)[number];

const WHY_ICONS: Record<WhyKey, React.ReactNode> = {
  independence: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  precision: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </svg>
  ),
  innovation: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
  commitment: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  ),
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <HomeContent />;
}

function HomeContent() {
  const t = useTranslations('home');

  return (
    <>
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #094f5c 0%, #1a92a8 50%, #0d6b7c 100%)' }}
      >
        {/* Geometric background pattern */}
        <div className="absolute inset-0 opacity-10" aria-hidden>
          <svg className="absolute right-0 top-0 w-1/2 h-full" viewBox="0 0 400 600" fill="none">
            <polygon points="400,0 400,600 0,600" fill="white" fillOpacity="0.08" />
            <polygon points="400,0 200,300 400,600" fill="white" fillOpacity="0.05" />
            <line x1="50" y1="0" x2="400" y2="350" stroke="white" strokeWidth="0.5" />
            <line x1="150" y1="0" x2="400" y2="250" stroke="white" strokeWidth="0.5" />
            <line x1="0" y1="100" x2="400" y2="500" stroke="white" strokeWidth="0.5" />
            <circle cx="300" cy="150" r="80" stroke="white" strokeWidth="0.5" fill="none" />
            <circle cx="300" cy="150" r="40" stroke="white" strokeWidth="0.5" fill="none" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-20 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span className="text-white/90 text-xs font-medium uppercase tracking-widest">
                {t('hero.badge')}
              </span>
            </div>

            {/* INDEP logo wordmark */}
            <div className="mb-6 flex justify-center lg:justify-start">
              <div className="flex flex-col items-start leading-none select-none">
                <div className="flex items-baseline">
                  <span className="font-display font-black text-white leading-none" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', letterSpacing: '-0.04em' }}>IN</span>
                  <span className="font-display font-black text-white/45 leading-none" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', letterSpacing: '-0.04em' }}>DEP</span>
                </div>
                <div className="w-full h-0.5 bg-white/50 my-2" />
                <span className="font-sans font-light text-white/70 uppercase tracking-[0.25em] whitespace-nowrap" style={{ fontSize: 'clamp(0.5rem, 1.5vw, 0.75rem)' }}>
                  Ingénieurie, Développement, Conceil
                </span>
              </div>
            </div>

            <p className="text-white/75 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/services"
                className="bg-white text-teal-dark font-semibold px-8 py-3.5 rounded-full hover:bg-white/90 transition-all hover:shadow-lg text-center"
              >
                {t('hero.cta_primary')}
              </Link>
              <Link
                href="/contact"
                className="border border-white/50 text-white font-medium px-8 py-3.5 rounded-full hover:bg-white/10 transition-all text-center"
              >
                {t('hero.cta_secondary')}
              </Link>
            </div>
          </div>

          {/* Right side decorative element */}
          <div className="hidden lg:flex flex-col gap-3 flex-shrink-0">
            {STATS.map((s) => (
              <div
                key={s.key}
                className="bg-white/10 border border-white/20 rounded-2xl px-8 py-5 backdrop-blur-sm text-center min-w-[180px]"
              >
                <div className="font-display font-black text-white text-4xl mb-1">{s.value}</div>
                <div className="text-white/65 text-xs uppercase tracking-wider">{t(`stats.${s.key}`)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-px h-8 bg-white/40" />
          <svg className="w-4 h-4 text-white/40" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-teal-darker mb-4">
              {t('services.title')}
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">{t('services.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map(({ key, icon }) => (
              <div
                key={key}
                className="group bg-teal-50 border border-teal-100 rounded-2xl p-8 hover:bg-teal shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <div className="text-teal group-hover:text-white transition-colors mb-5">{icon}</div>
                <h3 className="font-display font-bold text-lg text-teal-darker group-hover:text-white transition-colors mb-3">
                  {t(`services.${key}_title`)}
                </h3>
                <p className="text-slate-500 group-hover:text-white/80 text-sm leading-relaxed transition-colors mb-5">
                  {t(`services.${key}_desc`)}
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-teal group-hover:text-white text-sm font-medium transition-colors"
                >
                  {t('services.discover')}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-teal-dark py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {STATS.map((s) => (
              <div key={s.key}>
                <div className="font-display font-black text-white text-5xl mb-2">{s.value}</div>
                <div className="text-white/65 text-sm uppercase tracking-wider">{t(`stats.${s.key}`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY INDEP */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-teal-darker mb-4">{t('why.title')}</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">{t('why.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {([
              { key: 'independence', tKey: 'ind' },
              { key: 'precision', tKey: 'prec' },
              { key: 'innovation', tKey: 'inno' },
              { key: 'commitment', tKey: 'eng' },
            ] as { key: WhyKey; tKey: string }[]).map(({ key, tKey }) => (
              <div key={key} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-teal-50 text-teal mb-5">
                  {WHY_ICONS[key]}
                </div>
                <h3 className="font-display font-bold text-lg text-teal-darker mb-3">
                  {t(`why.${tKey}_title` as Parameters<typeof t>[0])}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {t(`why.${tKey}_desc` as Parameters<typeof t>[0])}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section
        className="py-24"
        style={{ background: 'linear-gradient(135deg, #0d6b7c 0%, #1a92a8 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-4xl text-white mb-4">{t('cta_title')}</h2>
          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">{t('cta_subtitle')}</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-teal-dark font-semibold px-10 py-4 rounded-full hover:bg-white/90 transition-all hover:shadow-xl text-base"
          >
            {t('cta_button')}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
