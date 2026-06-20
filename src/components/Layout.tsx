import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { t } from '../data/i18n';
import { useAssessmentStore } from '../store/assessmentStore';
import type { Language } from '../types/leadership';

export function Layout({ children }: { children: ReactNode }) {
  const language = useAssessmentStore((state) => state.language);
  const setLanguage = useAssessmentStore((state) => state.setLanguage);

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
        <Link to="/" className="flex items-center gap-2 font-bold tracking-tight text-slate-950" aria-label="LeaderLens home">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 text-white">L</span>
          LeaderLens
        </Link>
        <div className="flex items-center gap-2">
          <span className="hidden rounded-full bg-white/80 px-4 py-2 text-xs font-semibold text-slate-500 shadow-sm md:inline">
            {t(language, 'reportBadge')}
          </span>
          <label className="sr-only" htmlFor="language-select">
            {t(language, 'languageLabel')}
          </label>
          <select
            id="language-select"
            value={language}
            onChange={(event) => setLanguage(event.target.value as Language)}
            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-sm"
            aria-label={t(language, 'languageLabel')}
          >
            <option value="en">{t(language, 'english')}</option>
            <option value="es">{t(language, 'spanish')}</option>
          </select>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
