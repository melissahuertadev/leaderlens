import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnswerCard } from '../components/AnswerCard';
import { Button } from '../components/Button';
import { Layout } from '../components/Layout';
import { ProgressBar } from '../components/ProgressBar';
import { t } from '../data/i18n';
import { questions } from '../data/questions';
import { useAssessmentStore } from '../store/assessmentStore';

export function QuestionnairePage() {
  const navigate = useNavigate();
  const { answers, currentQuestion, language, setAnswer, nextQuestion, previousQuestion } = useAssessmentStore();
  const [showError, setShowError] = useState(false);
  const question = questions[currentQuestion];
  const selected = answers[question.id];
  const isLast = currentQuestion === questions.length - 1;

  const questionKey = useMemo(() => `question-${question.id}`, [question.id]);

  const handleNext = () => {
    if (!selected) {
      setShowError(true);
      return;
    }

    setShowError(false);
    if (isLast) {
      navigate('/results');
      return;
    }
    nextQuestion(questions.length);
  };

  return (
    <Layout>
      <section className="mx-auto w-full max-w-3xl px-5 pb-16 pt-4">
        <ProgressBar
          current={currentQuestion + 1}
          total={questions.length}
          questionLabel={t(language, 'progressQuestion')}
          ofLabel={t(language, 'progressOf')}
        />

        <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={questionKey}
              initial={{ opacity: 0, x: 32, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -32, scale: 0.98 }}
              transition={{ duration: 0.28 }}
            >
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-600">
                {t(language, 'scenario')} {question.id}
              </p>
              <h1 className="mt-3 text-2xl font-black leading-tight text-slate-950 sm:text-4xl">{question.text[language]}</h1>

              <div className="mt-7 grid gap-3" role="radiogroup" aria-label={`${t(language, 'progressQuestion')} ${question.id}`}>
                {question.options.map((option) => (
                  <AnswerCard
                    key={`${question.id}-${option.value}`}
                    id={`${question.id}-${option.value}`}
                    name={`question-${question.id}`}
                    text={option.text[language]}
                    selected={selected === option.value}
                    onSelect={() => {
                      setShowError(false);
                      setAnswer(question.id, option.value);
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {showError && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700"
              role="alert"
            >
              {t(language, 'validation')}
            </motion.p>
          )}

          <div className="mt-8 flex items-center justify-between gap-3">
            <Button variant="secondary" onClick={previousQuestion} disabled={currentQuestion === 0}>
              {t(language, 'previous')}
            </Button>
            <Button onClick={handleNext}>{isLast ? t(language, 'viewResults') : t(language, 'next')}</Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
