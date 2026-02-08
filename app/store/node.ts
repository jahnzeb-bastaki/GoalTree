import { defineStore } from 'pinia'

export interface Node {
  id: number
  next_nodes: number[]
  estimated_duration: string
  task_description: string
}

export interface Workflow {
  basic_info: string
  tasks: Node[]
}

export const useNodeStore = defineStore('nodes', {
  state: (): Workflow => ({
    basic_info: '',
    tasks: []
  }),

  getters: {
    getNodes: (state) => state.tasks
  },

  actions: {
    setNodes(workflow: Workflow) {
      this.basic_info = workflow.basic_info
      this.tasks = workflow.tasks
      console.log("Nodes set in store:", this.tasks)
    }
  }
})