import { defineStore } from 'pinia';

interface EmailState {
  email: string
}

export const useEmailStore = defineStore('email', {
  state: (): EmailState => ({
    email: '',
  }),
  actions: {
    setEmail(email: string) {
      this.email = email;
    },
  },
});