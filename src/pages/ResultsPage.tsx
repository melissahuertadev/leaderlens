import { useEffect, useRef, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Download, FileText, ImageDown, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { Button } from '../components/Button';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { Layout } from '../components/Layout';
import { ProfileIllustration } from '../components/ProfileIllustration';
import { RadarScoreChart } from '../components/RadarScoreChart';
import { ReportSection } from '../components/ReportSection';
import { ShareResultCard } from '../components/ShareResultCard';
import { t } from '../data/i18n';
import { profiles } from '../data/profiles';
import { questions } from '../data/questions';
import { useAssessmentStore } from '../store/assessmentStore';
import { useAssessmentResult } from '../hooks/useAssessmentResult';
import { downloadReportAsPdf, downloadReportAsPng } from '../utils/exportReport';

export function ResultsPage() {
  const reportRef = useRef<HTMLDivElement>(null);
  const shareCardRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const language = useAssessmentStore((state) => state.language);
  const startRetake = useAssessmentStore((state) => state.startRetake);
  const { profile, secondaryProfile, scores, adaptability, interpretations, recommendations, complete } = useAssessmentResult();

  useEffect(() => {
    if (!complete) return;
    setShowConfetti(true);
    const timer = window.setTimeout(() => setShowConfetti(false), 1800);
    return () => window.clearTimeout(timer);
  }, [complete]);

  if (!complete) {
    return <Navigate to="/questionnaire" replace />;
  }

  const handleExport = async (type: 'png' | 'pdf') => {
    if (!reportRef.current) return;
    setExporting(type);
    try {
      if (type === 'png') await downloadReportAsPng(reportRef.current);
      if (type === 'pdf') await downloadReportAsPdf(reportRef.current);
    } finally {
      setExporting(null);
    }
  };

  const handleLinkedInExport = async () => {
    if (!shareCardRef.current) return;
    setExporting('linkedin');
    try {
      await downloadReportAsPng(shareCardRef.current, 'leaderlens-linkedin-card.png');
    } finally {
      setExporting(null);
    }
  };

  return (
    <Layout>
      <ConfettiBurst active={showConfetti} />
      <section className="mx-auto w-full max-w-6xl px-5 pb-16 pt-4">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-500">{t(language, 'reportIntro')}</p>
            <h1 className="text-3xl font-black text-slate-950 sm:text-4xl">{t(language, 'profileTitle')}</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => handleExport('png')} disabled={Boolean(exporting)}>
              <Download className="mr-2 inline size-4" /> {exporting === 'png' ? t(language, 'exporting') : t(language, 'downloadReport')}
            </Button>
            <Button variant="secondary" onClick={() => handleExport('pdf')} disabled={Boolean(exporting)}>
              <FileText className="mr-2 inline size-4" /> {exporting === 'pdf' ? t(language, 'exporting') : 'PDF'}
            </Button>
            <Button onClick={handleLinkedInExport} disabled={Boolean(exporting)}>
              <ImageDown className="mr-2 inline size-4" /> {exporting === 'linkedin' ? t(language, 'exporting') : t(language, 'linkedinImage')}
            </Button>
          </div>
        </div>

        <div ref={reportRef} className="rounded-[2.25rem] bg-[#f8fbff] p-3 sm:p-6">
          <div className="mb-5 grid gap-4 sm:grid-cols-3">
            <MetricCard label={t(language, 'leadershipAdaptability')} value={adaptability} suffix="%" />
            <MetricCard label={t(language, 'leadershipStyle')} value={scores[profile.key]} suffix={`/${questions.length}`} title={profile.label[language]} />
            <MetricCard label={t(language, 'secondaryStyle')} value={scores[secondaryProfile.key]} suffix={`/${questions.length}`} title={secondaryProfile.label[language]} />
          </div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <ProfileIllustration profile={profile} language={language} />
            <section className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
              <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-gradient-to-br from-violet-100 to-blue-100" aria-hidden="true" />
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-violet-600">{t(language, 'leadershipStyle')}</p>
              <h2 className="mt-3 text-4xl font-black text-slate-950 sm:text-5xl">{profile.title[language]}</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">{profile.shortDescription[language]}</p>
              <div className="mt-5 rounded-2xl bg-slate-50 px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{t(language, 'secondaryStyle')}</p>
                <p className="mt-1 text-base font-bold text-slate-800">{secondaryProfile.title[language]}</p>
              </div>
              <div className="mt-8">
                <div className="mb-2 flex justify-between text-sm font-bold text-slate-600">
                  <span>{t(language, 'leadershipAdaptability')}</span>
                  <span><AnimatedCounter value={adaptability} suffix="%" /></span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${adaptability}%` }}
                    transition={{ duration: 0.8 }}
                    className={`h-full rounded-full bg-gradient-to-r ${profile.gradient}`}
                  />
                </div>
                <p className="mt-3 text-sm text-slate-500">
                  {t(language, 'adaptabilityNote')}
                </p>
              </div>
            </section>
          </motion.div>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <ReportSection title={t(language, 'leadershipDimensions')}>
              <RadarScoreChart scores={scores} language={language} />
            </ReportSection>
            <ReportSection title={t(language, 'scoreSummary')}>
              <div className="space-y-4">
                {[
                  [profiles.S1.title[language], scores.S1],
                  [profiles.S2.title[language], scores.S2],
                  [profiles.S3.title[language], scores.S3],
                  [profiles.S4.title[language], scores.S4],
                ].map(([label, score]) => (
                  <div key={label}>
                    <div className="mb-2 flex justify-between text-sm font-semibold text-slate-600">
                      <span>{label}</span>
                      <span><AnimatedCounter value={score as number} />/{questions.length}</span>
                    </div>
                    <div className="h-3 rounded-full bg-slate-100">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${((score as number) / questions.length) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        className={`h-full rounded-full bg-gradient-to-r ${profile.gradient}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </ReportSection>
            <div className="lg:col-span-2">
              <ReportSection title={t(language, 'shareCard')}>
                <div className="grid gap-5 lg:grid-cols-[1fr_0.58fr] lg:items-center">
                  <div ref={shareCardRef}>
                    <ShareResultCard
                      profile={profile}
                      secondaryProfile={secondaryProfile}
                      scores={scores}
                      adaptability={adaptability}
                      language={language}
                    />
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-5">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-violet-600">{t(language, 'shareHeadline')}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{t(language, 'shareDescription')}</p>
                    <Button className="mt-5 w-full" onClick={handleLinkedInExport} disabled={Boolean(exporting)}>
                      <ImageDown className="mr-2 inline size-4" />
                      {exporting === 'linkedin' ? t(language, 'exporting') : t(language, 'downloadLinkedin')}
                    </Button>
                  </div>
                </div>
              </ReportSection>
            </div>
            <ReportSection title={t(language, 'interpretationRanges')}>
              <div className="grid gap-3">
                {interpretations.map((item) => (
                  <div key={item.style} className="rounded-2xl bg-slate-50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-slate-900">{profiles[item.style].title[language]}</h3>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-violet-700 shadow-sm">
                        {item.percent}% - {item.range}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.summary}</p>
                  </div>
                ))}
              </div>
            </ReportSection>
            <ReportList title={t(language, 'recommendations')} items={recommendations} />
            <ReportList title={t(language, 'strengths')} items={profile.strengths[language]} />
            <ReportList title={t(language, 'risks')} items={profile.risks[language]} />
            <ReportList title={t(language, 'situations')} items={profile.situations[language]} wide />
          </div>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/questionnaire">
            <Button variant="secondary">{t(language, 'reviewAnswers')}</Button>
          </Link>
          <Link to="/questionnaire" onClick={startRetake}>
            <Button>
              <RotateCcw className="mr-2 inline size-4" /> {t(language, 'retake')}
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}

function MetricCard({
  label,
  value,
  suffix = '',
  title,
}: {
  label: string;
  value: number;
  suffix?: string;
  title?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm"
    >
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{label}</p>
      {title && <p className="mt-2 text-lg font-black text-slate-900">{title}</p>}
      <p className="mt-2 text-4xl font-black report-gradient-text">
        <AnimatedCounter value={value} suffix={suffix} />
      </p>
    </motion.div>
  );
}

function ReportList({ title, items, wide = false }: { title: string; items: string[]; wide?: boolean }) {
  return (
    <div className={wide ? 'lg:col-span-2' : undefined}>
      <ReportSection title={title}>
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium leading-6 text-slate-700">
              {item}
            </li>
          ))}
        </ul>
      </ReportSection>
    </div>
  );
}
