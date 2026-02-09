import { defineStore } from 'pinia';

interface GoalState {
  statement: string
}

export const useGoalStore = defineStore('goal', {
  state: (): GoalState => ({
    statement: '',
  }),
  actions: {
    setGoal(statement: string) {
      this.statement = statement;
      console.log("give up")
    },
  },
});