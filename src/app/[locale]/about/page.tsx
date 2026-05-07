import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';

const TEAM = [
  { name: 'Adil Boumahdi', role: 'Directeur Général — Ingénieur Structure', initials: 'AB' },
  { name: 'Sara El Mansouri', role: 'Directrice Technique — BIM Manager', initials: 'SE' },
  { name: 'Karim Benali', role: 'Chef de Projet — Maîtrise d\'Œuvre', initials: 'KB' },
  { name: 'Claire Dupont', role: 'Ingénieure Génie Civil', initials: 'CD' },
];

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <AboutContent />;
}

function AboutContent() {
  const t = useTranslations('about');

  const values = [
    { titleKey: 'v1_title', textKey: 'v1_text', color: 'bg-teal-50 border-teal-100' },
    { titleKey: 'v2_title', textKey: 'v2_text', color: 'bg-slate-50 border-slate-200' },
    { titleKey: 'v3_title', textKey: 'v3_text', color: 'bg-teal-50 border-teal-100' },
    { titleKey: 'v4_title', textKey: 'v4_text', color: 'bg-slate-50 border-slate-200' },
  ] as const;

  return (
    <>
      {/* Hero */}
      <section
        className="pt-32 pb-20 text-center"
        style={{ background: 'linear-gradient(135deg, #094f5c 0%, #1a92a8 100%)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="font-display font-black text-5xl text-white mb-5">{t('hero_title')}</h1>
          <p className="text-white/70 text-xl leading-relaxed">{t('hero_subtitle')}</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display font-bold text-3xl text-teal-darker mb-8">{t('story_title')}</h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-6">{t('story_p1')}</p>
            <p className="text-slate-500 text-lg leading-relaxed">{t('story_p2')}</p>
          </div>
          <div
            className="rounded-3xl p-10 grid grid-cols-2 gap-6"
            style={{ background: 'linear-gradient(135deg, #eef9fb 0%, #d0f0f7 100%)' }}
          >
            {[['20+', 'Années'], ['600+', 'Projets'], ['80+', 'Clients'], ['18', 'Experts']].map(([val, lbl]) => (
              <div key={lbl} className="bg-white rounded-2xl p-6 text-center shadow-sm">
                <div className="font-display font-black text-3xl text-teal mb-1">{val}</div>
                <div className="text-slate-500 text-sm uppercase tracking-wider">{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl text-teal-darker text-center mb-14">{t('values_title')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map(({ titleKey, textKey, color }) => (
              <div key={titleKey} className={`rounded-2xl border p-8 ${color}`}>
                <h3 className="font-display font-bold text-xl text-teal-darker mb-3">{t(titleKey)}</h3>
                <p className="text-slate-500 leading-relaxed">{t(textKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl text-teal-darker mb-3">{t('team_title')}</h2>
            <p className="text-slate-500 text-lg">{t('team_subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member) => (
              <div key={member.name} className="text-center group">
                <div
                  className="w-24 h-24 rounded-full mx-auto mb-5 flex items-center justify-center text-white font-display font-bold text-2xl shadow-md group-hover:shadow-teal/30 transition-shadow"
                  style={{ background: 'linear-gradient(135deg, #1a92a8, #0d6b7c)' }}
                >
                  {member.initials}
                </div>
                <h3 className="font-semibold text-teal-darker mb-1">{member.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
