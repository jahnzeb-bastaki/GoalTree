// src/stores/questions.ts
import { defineStore } from 'pinia'

/**
 * Question schema
 */
export type QuestionType = 'dropdown' | 'textbox' | 'yes/no'

export interface Answers {
    id: number
    question: string
    answer: string
}

/**
 * Pinia store
 */
export const useAnswersStore = defineStore('answers', {
  state: () => ({
    answers: [] as Answers[]
  }),

  getters: {
    getAnswers: (state) => {
      return state.answers
    },
    getAnswersString: (state) => {
      return state.answers.map(answer => `question: ${answer.question}, answer: ${answer.answer}`).join(', ')
    }
  },

  actions: {
    setAnswers(answers: Answers[]) {
      this.answers = answers
    },

    addAnswer(answer: Answers) {
      this.answers.push(answer)
    },

    clearAnswers() {
      this.answers = []
    },

    setAnswersFromJson(json: string) {
      try {
        const parsed = JSON.parse(json) as Answers[]
        this.answers = parsed
      } catch (error) {
        console.error('Invalid JSON', error)
      }
    }
  }
})
