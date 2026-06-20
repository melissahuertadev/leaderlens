import { useMemo } from 'react';
import { getResult } from '../utils/scoring';
import { useAssessmentStore } from '../store/assessmentStore';

export function useAssessmentResult() {
  const answers = useAssessmentStore((state) => state.answers);
  const language = useAssessmentStore((state) => state.language);
  return useMemo(() => getResult(answers, language), [answers, language]);
}
