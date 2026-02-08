// src/stores/questions.ts
import { defineStore } from 'pinia'

/**
 * Question schema
 */
export type QuestionType = 'dropdown' | 'textbox' | 'yes/no'

export interface Node {
  id: number
  next_nodes: number[]
  estimated_duration: string
  task_description: string
}

/**
 * Pinia store
 */
export const useGoalTreeStore = defineStore('goalTree', {
  state: () => ({
    nodes: [] as Node[]
  }),

  getters: {
    getNodes: (state) => {
      return state.nodes
    }
  },

  actions: {
    setNodes(nodes: Node[]) {
      this.nodes = nodes
    },

    addNode(node: Node) {
      this.nodes.push(node)
    },

    clearNodes() {
      this.nodes = []
    },

    setNodesFromJson(json: string) {
      try {
        const parsed = JSON.parse(json) as Node[]
        this.nodes = parsed
      } catch (error) {
        console.error('Invalid JSON', error)
      }
    }
  }
})
