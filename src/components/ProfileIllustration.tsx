import { Compass, Orbit, Rocket, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Language, LeadershipProfile } from '../types/leadership';
import { t } from '../data/i18n';

const icons = {
  Compass,
  Spark: Sparkles,
  Orbit,
  Launch: Rocket,
};

export function ProfileIllustration({ profile, language }: { profile: LeadershipProfile; language: Language }) {
  const Icon = icons[profile.icon as keyof typeof icons] ?? Sparkles;

  return (
    <div className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${profile.gradient} p-6 text-white shadow-soft`}>
      <div className="absolute -right-14 -top-14 size-44 rounded-full bg-white/15" />
      <div className="absolute -bottom-16 left-8 size-36 rounded-full bg-white/10" />
      <div className="relative z-10">
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-6 grid size-20 place-items-center rounded-3xl bg-white/20 backdrop-blur"
        >
          <Icon className="size-10" aria-hidden="true" />
        </motion.div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/75">{t(language, 'visualProfile')}</p>
        <h2 className="mt-2 text-3xl font-bold">{profile.title[language]}</h2>
        <p className="mt-3 max-w-md text-sm leading-6 text-white/85">{profile.description[language]}</p>
      </div>
      <div className="relative z-10 mt-8" aria-hidden="true">
        <ProfileMotif styleKey={profile.key} />
      </div>
    </div>
  );
}

function ProfileMotif({ styleKey }: { styleKey: LeadershipProfile['key'] }) {
  if (styleKey === 'S1') {
    return (
      <div className="grid grid-cols-4 gap-3">
        {[0.55, 0.72, 0.9, 0.68].map((height, index) => (
          <motion.span
            key={index}
            initial={{ height: 18 }}
            animate={{ height: 104 * height }}
            transition={{ delay: index * 0.08, type: 'spring' }}
            className="rounded-t-2xl bg-white/30"
          />
        ))}
      </div>
    );
  }

  if (styleKey === 'S2') {
    return (
      <div className="flex items-center justify-between gap-3">
        {[0, 1, 2].map((item) => (
          <motion.span
            key={item}
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.8, delay: item * 0.25, repeat: Infinity }}
            className="grid size-16 place-items-center rounded-full bg-white/25"
          >
            <span className="size-7 rounded-full bg-white/55" />
          </motion.span>
        ))}
      </div>
    );
  }

  if (styleKey === 'S3') {
    return (
      <div className="relative h-28">
        {[0, 1, 2, 3].map((item) => (
          <motion.span
            key={item}
            animate={{ rotate: 360 }}
            transition={{ duration: 18 + item * 4, repeat: Infinity, ease: 'linear' }}
            className="absolute left-1/2 top-1/2 rounded-full border border-white/35"
            style={{
              width: 56 + item * 24,
              height: 56 + item * 24,
              marginLeft: -(28 + item * 12),
              marginTop: -(28 + item * 12),
            }}
          />
        ))}
        <span className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/55" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[1fr_1.6fr_1fr] items-end gap-3">
      <span className="h-16 rounded-2xl bg-white/20" />
      <motion.span
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="h-28 rounded-[2rem] bg-white/35"
      />
      <span className="h-20 rounded-2xl bg-white/20" />
    </div>
  );
}
