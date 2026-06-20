import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Language, LeadershipStyle } from '../types/leadership';

type AssessmentState = {
  answers: Record<number, LeadershipStyle>;
  currentQuestion: number;
  language: Language;
  setAnswer: (questionId: number, value: LeadershipStyle) => void;
  nextQuestion: (total: number) => void;
  previousQuestion: () => void;
  setLanguage: (language: Language) => void;
  startRetake: () => void;
  reset: () => void;
};

export const useAssessmentStore = create<AssessmentState>()(
  persist(
    (set) => ({
      answers: {},
      currentQuestion: 0,
      language: 'en',
      setAnswer: (questionId, value) =>
        set((state) => ({
          answers: { ...state.answers, [questionId]: value },
        })),
      nextQuestion: (total) =>
        set((state) => ({
          currentQuestion: Math.min(state.currentQuestion + 1, total - 1),
        })),
      previousQuestion: () =>
        set((state) => ({
          currentQuestion: Math.max(state.currentQuestion - 1, 0),
        })),
      setLanguage: (language) => set({ language }),
      startRetake: () => set({ answers: {}, currentQuestion: 0 }),
      reset: () => set({ answers: {}, currentQuestion: 0 }),
    }),
    {
      name: 'leaderlens-assessment',
      version: 2,
      migrate: (persistedState, version) => {
        const state = persistedState as AssessmentState;
        if (version < 2) {
          return {
            ...state,
            answers: {},
            currentQuestion: 0,
          };
        }
        return state;
      },
      partialize: (state) => ({
        answers: state.answers,
        currentQuestion: state.currentQuestion,
        language: state.language,
      }),
    },
  ),
);
