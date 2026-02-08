// src/stores/questions.ts
import { defineStore } from 'pinia'

/**
 * Question schema
 */
export type QuestionType = 'dropdown' | 'textbox' | 'yes/no'

export interface Question {
  id: number
  question: string
  question_type: QuestionType
  dropdown_options?: string[]
}

/**
 * Pinia store
 */
export const useGeminiQuestionsStore = defineStore('geminiQuestions', {
  state: () => ({
    questions: [] as Question[]
  }),

  getters: {
    getQuestions: (state) => {
      return state.questions
    }
  },

  actions: {
    setQuestions(questions: Question[]) {
      this.questions = questions
    },

    addQuestion(question: Question) {
      this.questions.push(question)
    },

    clearQuestions() {
      this.questions = []
    },

    setQuestionsFromJson(json: string) {
      try {
        const parsed = JSON.parse(json) as Question[]
        this.questions = parsed
      } catch (error) {
        console.error('Invalid JSON', error)
      }
    }
  }
})
