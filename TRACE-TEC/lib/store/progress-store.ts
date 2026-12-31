"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface LocalSubmission {
  id?: string;
  labId: string;
  score: number;
  createdAt: string;
}

interface ProgressState {
  /** True once the persisted localStorage slice has been read on the client. */
  _hasHydrated: boolean;
  lessons: Record<string, boolean>;
  labs: Record<string, boolean>;
  /** Best score (0–100) per quiz id. */
  quizzes: Record<string, number>;
  /** ISO timestamps keyed by "lesson:<id>" or "lab:<id>". */
  completedAt: Record<string, string>;
  submissions: LocalSubmission[];

  setHasHydrated: (value: boolean) => void;
  completeLesson: (lessonId: string) => void;
  completeLab: (labId: string) => void;
  recordQuiz: (quizId: string, score: number) => void;
  addSubmission: (submission: LocalSubmission) => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      _hasHydrated: false,
      lessons: {},
      labs: {},
      quizzes: {},
      completedAt: {},
      submissions: [],

      setHasHydrated: (value) => set({ _hasHydrated: value }),

      completeLesson: (lessonId) => {
        const state = get();
        if (state.lessons[lessonId]) return;

        set((current) => ({
          lessons: { ...current.lessons, [lessonId]: true },
          completedAt: {
            ...current.completedAt,
            [`lesson:${lessonId}`]: new Date().toISOString(),
          },
        }));

      },

      completeLab: (labId) => {
        const state = get();
        if (state.labs[labId]) return;

        set((current) => ({
          labs: { ...current.labs, [labId]: true },
          completedAt: {
            ...current.completedAt,
            [`lab:${labId}`]: new Date().toISOString(),
          },
        }));

      },

      recordQuiz: (quizId, score) => {
        const safeScore = Math.max(0, Math.min(100, Math.round(score)));
        set((current) => {
          const previous = current.quizzes[quizId] ?? 0;
          return {
            quizzes: {
              ...current.quizzes,
              [quizId]: Math.max(previous, safeScore),
            },
            completedAt: {
              ...current.completedAt,
              [`quiz:${quizId}`]:
                current.completedAt[`quiz:${quizId}`] ??
                new Date().toISOString(),
            },
          };
        });
      },

      addSubmission: (submission) => {
        set((current) => ({
          submissions: [submission, ...current.submissions].slice(0, 25),
        }));
      },
    }),
    {
      name: "tracetec-progress-v1",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        lessons: state.lessons,
        labs: state.labs,
        quizzes: state.quizzes,
        completedAt: state.completedAt,
        submissions: state.submissions,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
