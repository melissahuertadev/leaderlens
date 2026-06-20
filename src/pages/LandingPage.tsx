import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Clock, ShieldCheck } from 'lucide-react';
import { Button } from '../components/Button';
import { Layout } from '../components/Layout';
import { t } from '../data/i18n';
import { useAssessmentStore } from '../store/assessmentStore';

export function LandingPage() {
  const answers = useAssessmentStore((state) => state.answers);
  const language = useAssessmentStore((state) => state.language);
  const hasProgress = Object.keys(answers).length > 0;

  return (
    <Layout>
      <section className="mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center gap-10 px-5 pb-14 pt-6 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="mb-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-violet-700 shadow-sm">
            {t(language, 'assessmentName')}
          </p>
          <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            LeaderLens
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            {t(language, 'heroDescription')}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-600">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
              <Clock className="size-4 text-blue-500" /> {t(language, 'completionTime')}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
              <ShieldCheck className="size-4 text-violet-500" /> {t(language, 'noLogin')}
            </span>
          </div>
          <Link to="/questionnaire" className="mt-9 inline-block">
            <Button className="px-7 py-4 text-base">
              {hasProgress ? t(language, 'continueAssessment') : t(language, 'startAssessment')} <ArrowRight className="ml-2 inline size-5" aria-hidden="true" />
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative rounded-[2.25rem] bg-gradient-to-br from-violet-600 via-blue-500 to-cyan-400 p-5 shadow-soft"
          aria-label="Assessment preview"
        >
          <div className="rounded-[1.75rem] bg-white/95 p-5 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">{t(language, 'currentLens')}</p>
                <h2 className="text-2xl font-bold text-slate-950">{language === 'en' ? 'S2 Coaching' : 'S2 Entrenar'}</h2>
              </div>
              <div className="grid size-14 place-items-center rounded-2xl bg-violet-100 text-violet-700">
                <BarChart3 aria-hidden="true" />
              </div>
            </div>
            <div className="mt-8 space-y-4">
              {[t(language, 'direction'), t(language, 'dialogue'), t(language, 'support'), t(language, 'autonomy')].map((item, index) => (
                <div key={item}>
                  <div className="mb-2 flex justify-between text-sm font-semibold text-slate-600">
                    <span>{item}</span>
                    <span>{82 - index * 9}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${82 - index * 9}%` }}
                      transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}
