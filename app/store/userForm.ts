// src/stores/questions.ts
import { defineStore } from 'pinia'

/**
 * Question schema
 */
export type QuestionType = 'dropdown' | 'textbox' | 'yes/no'

export interface UserForm {
  email: string
  firstName: string
  lastName: string
  age: number
}

/**
 * Pinia store
 */
export const useUserFormStore = defineStore('userForm', {
  state: () => ({
    userForm: [] as UserForm[]
  }),

  getters: {
    getEmail: (state) => {
      return state.userForm.map(form => form.email)
    },
    getFirstName: (state) => {
      return state.userForm.map(form => form.firstName)
    },
    getLastName: (state) => {
      return state.userForm.map(form => form.lastName)
    },
    getAge: (state) => {
      return state.userForm.map(form => form.age)
    },
    getUserFormString: (state) => {
      return state.userForm.map(form => `first name: ${form.firstName}, last name: ${form.lastName}, email: ${form.email}, age: ${form.age}`).join(', ')
    }
  },

  actions: {
    setUserForm(userForm: UserForm[]) {
      this.userForm = userForm
    },

    clearUserForm() {
      this.userForm = []
    }
  }
})
