import { Award, Sparkles } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';
import { t } from '../data/i18n';
import type { Language, LeadershipProfile, Scores } from '../types/leadership';
import { profiles } from '../data/profiles';
import { questions } from '../data/questions';

export function ShareResultCard({
  profile,
  secondaryProfile,
  scores,
  adaptability,
  language,
}: {
  profile: LeadershipProfile;
  secondaryProfile: LeadershipProfile;
  scores: Scores;
  adaptability: number;
  language: Language;
}) {
  const scoreRows = [
    { label: profiles.S1.label[language], value: scores.S1 },
    { label: profiles.S2.label[language], value: scores.S2 },
    { label: profiles.S3.label[language], value: scores.S3 },
    { label: profiles.S4.label[language], value: scores.S4 },
  ];

  return (
    <article className="relative aspect-[1200/627] w-full overflow-hidden rounded-[2rem] bg-slate-950 p-6 text-white shadow-soft sm:p-8">
      <div className={`absolute inset-0 bg-gradient-to-br ${profile.gradient} opacity-90`} />
      <div className="absolute -right-20 -top-24 size-72 rounded-full bg-white/20 blur-2xl" />
      <div className="absolute -bottom-24 left-10 size-64 rounded-full bg-cyan-200/20 blur-2xl" />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl bg-white/18 backdrop-blur">
              <Award className="size-7" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-white/70">LeaderLens</p>
              <p className="text-sm font-semibold text-white/85">{t(language, 'reportBadge')}</p>
            </div>
          </div>
          <span className="rounded-full bg-white/16 px-4 py-2 text-sm font-bold backdrop-blur">
            {t(language, 'leadershipAdaptability')}: <AnimatedCounter value={adaptability} suffix="%" />
          </span>
        </div>

        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/16 px-4 py-2 text-sm font-bold backdrop-blur">
            <Sparkles className="size-4" aria-hidden="true" /> {t(language, 'leadershipStyle')}
          </p>
          <h2 className="max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">{profile.title[language]}</h2>
          <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-white/84">{profile.shortDescription[language]}</p>
        </div>

        <div className="grid gap-3 md:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl bg-white/14 p-4 backdrop-blur">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/65">{t(language, 'secondaryStyle')}</p>
            <p className="mt-1 text-xl font-black">{secondaryProfile.title[language]}</p>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {scoreRows.map((row) => (
              <div key={row.label} className="rounded-2xl bg-white/14 p-3 backdrop-blur">
                <p className="truncate text-xs font-bold text-white/70">{row.label}</p>
                <p className="mt-1 text-2xl font-black">
                  <AnimatedCounter value={Math.round((row.value / questions.length) * 100)} suffix="%" />
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
