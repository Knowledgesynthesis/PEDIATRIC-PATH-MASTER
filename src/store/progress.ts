import { create } from 'zustand'
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware'
import { DAY } from '../lib/utils'

export type ThemeChoice = 'system' | 'light' | 'dark'

export interface QuizRecord {
  /** times answered correctly */
  c: number
  /** attempts */
  a: number
  /** whether the latest attempt was correct */
  last: boolean
}

export interface CardRecord {
  box: number
  due: number
}

/** Leitner intervals in days for boxes 1..5. */
export const LEITNER_DAYS = [0, 1, 3, 7, 16, 35]

interface ProgressState {
  theme: ThemeChoice
  completed: Record<string, number>
  quiz: Record<string, QuizRecord>
  cards: Record<string, CardRecord>
  cases: Record<string, boolean>
  setTheme: (theme: ThemeChoice) => void
  toggleComplete: (moduleId: string) => void
  recordAnswer: (questionId: string, correct: boolean) => void
  reviewCard: (cardId: string, knew: boolean) => void
  recordCase: (caseId: string, correct: boolean) => void
  resetProgress: () => void
}

/** localStorage can throw (private mode, blocked storage); never let that break the app. */
const safeStorage: StateStorage = {
  getItem: (name) => {
    try {
      return window.localStorage.getItem(name)
    } catch {
      return null
    }
  },
  setItem: (name, value) => {
    try {
      window.localStorage.setItem(name, value)
    } catch {
      /* ignore */
    }
  },
  removeItem: (name) => {
    try {
      window.localStorage.removeItem(name)
    } catch {
      /* ignore */
    }
  },
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      theme: 'system',
      completed: {},
      quiz: {},
      cards: {},
      cases: {},
      setTheme: (theme) => set({ theme }),
      toggleComplete: (moduleId) =>
        set((state) => {
          const completed = { ...state.completed }
          if (completed[moduleId]) delete completed[moduleId]
          else completed[moduleId] = Date.now()
          return { completed }
        }),
      recordAnswer: (questionId, correct) =>
        set((state) => {
          const prev = state.quiz[questionId] ?? { c: 0, a: 0, last: false }
          return {
            quiz: { ...state.quiz, [questionId]: { c: prev.c + (correct ? 1 : 0), a: prev.a + 1, last: correct } },
          }
        }),
      reviewCard: (cardId, knew) =>
        set((state) => {
          const prev = state.cards[cardId]
          const box = knew ? Math.min((prev?.box ?? 0) + 1, LEITNER_DAYS.length - 1) : 1
          const due = Date.now() + (knew ? LEITNER_DAYS[box] * DAY : 0)
          return { cards: { ...state.cards, [cardId]: { box, due } } }
        }),
      recordCase: (caseId, correct) => set((state) => ({ cases: { ...state.cases, [caseId]: correct } })),
      resetProgress: () => set({ completed: {}, quiz: {}, cards: {}, cases: {} }),
    }),
    {
      name: 'ppm-progress',
      version: 1,
      storage: createJSONStorage(() => safeStorage),
      partialize: ({ theme, completed, quiz, cards, cases }) => ({ theme, completed, quiz, cards, cases }),
    },
  ),
)
