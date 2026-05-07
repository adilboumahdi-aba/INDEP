'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

const PROJECTS = [
  {
    title: 'Réhabilitation du Pont de la Vézère',
    location: 'Corrèze, France',
    category: 'civil',
    year: '2023',
    desc: 'Diagnostic structurel, études de renforcement et maîtrise d\'œuvre pour la réhabilitation d\'un pont routier de 120 m.',
  },
  {
    title: 'Immeuble de Bureaux Green Tower',
    location: 'La Défense, Paris',
    category: 'building',
    year: '2022',
    desc: 'Études structure et BIM Management pour un immeuble R+18, certifications HQE et BREEAM.',
  },
  {
    title: 'Plateforme Logistique Nord',
    location: 'Lille, France',
    category: 'industrial',
    year: '2022',
    desc: 'Maîtrise d\'œuvre complète pour une plateforme logistique de 45 000 m² en structure métallique.',
  },
  {
    title: 'Campus Universitaire',
    location: 'Lyon, France',
    category: 'building',
    year: '2021',
    desc: 'Coordination BIM et études techniques pour la construction de 3 bâtiments universitaires.',
  },
  {
    title: 'Viaduc de la Durance',
    location: 'PACA, France',
    category: 'infrastructure',
    year: '2021',
    desc: 'Assistance à maîtrise d\'ouvrage et expertise technique pour un viaduc autoroutier de 800 m.',
  },
  {
    title: 'Résidence Étudiante Bordeaux',
    location: 'Bordeaux, France',
    category: 'building',
    year: '2020',
    desc: 'Études et maîtrise d\'œuvre pour une résidence de 350 logements en construction bois RT2012.',
  },
] as const;

type Category = 'all' | 'building' | 'civil' | 'industrial' | 'infrastructure';

const CATEGORY_COLORS: Record<string, string> = {
  building: 'bg-blue-50 text-blue-700',
  civil: 'bg-teal-50 text-teal-dark',
  industrial: 'bg-orange-50 text-orange-700',
  infrastructure: 'bg-purple-50 text-purple-700',
};

export default function ReferencesPage() {
  const t = useTranslations('references');
  const [active, setActive] = useState<Category>('all');

  const filters: { key: Category; label: string }[] = [
    { key: 'all', label: t('filter_all') },
    { key: 'building', label: t('filter_building') },
    { key: 'civil', label: t('filter_civil') },
    { key: 'industrial', label: t('filter_industrial') },
    { key: 'infrastructure', label: t('filter_infra') },
  ];

  const filtered = active === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === active);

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

      {/* Filters + Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Filter buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-14">
            {filters.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActive(key)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  active === key
                    ? 'bg-teal text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Projects grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <div
                key={project.title}
                className="rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-teal-100 transition-all group"
              >
                {/* Top colored bar */}
                <div className="h-2 bg-teal" />
                <div className="p-7">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${CATEGORY_COLORS[project.category]}`}>
                      {t(`filter_${project.category === 'civil' ? 'civil' : project.category === 'building' ? 'building' : project.category === 'industrial' ? 'industrial' : 'infra'}`)}
                    </span>
                    <span className="text-slate-400 text-sm font-medium flex-shrink-0">{project.year}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-teal-darker mb-2 group-hover:text-teal transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-4">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    {project.location}
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
