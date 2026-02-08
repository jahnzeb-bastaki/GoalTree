<template>
  <div ref="cyEl" class="cy-container"></div>
</template>

<script setup lang="ts">
import { ref, shallowRef, onMounted, watch } from 'vue'
import cytoscape, { type Core, type ElementDefinition } from 'cytoscape'
import type { Node } from '~/store/node'

const props = defineProps<{ workflow: Node[] }>()

const cyEl = ref<HTMLElement | null>(null)
const cy = shallowRef<Core | null>(null)

function buildElementsFromWorkflow(data: Node[]): ElementDefinition[] {
  const nodes: ElementDefinition[] = []
  const edges: ElementDefinition[] = []

  for (const task of data) {
    nodes.push({
      data: {
        id: String(task.id),
        label: `#${task.id}\n${task.task_description}\n⏱ ${task.estimated_duration}`
      }
    })
    for (const nextId of task.next_nodes) {
      edges.push({
        data: { id: `${task.id}-${nextId}`, source: String(task.id), target: String(nextId) }
      })
    }
  }

  return [...nodes, ...edges]
}

function initCy() {
  if (!cyEl.value || cy.value) return
  cy.value = cytoscape({
    container: cyEl.value,
    elements: buildElementsFromWorkflow(props.workflow),
    style: [
      {
        selector: 'node',
        style: {
          label: 'data(label)',
          shape: 'round-rectangle',
          padding: '20px',
          'background-color': '#4f46e5',
          color: '#fff',
          'text-wrap': 'wrap',
          'text-max-width': '160px',
          'text-valign': 'center',
          'font-size': 12
        }
      },
      {
        selector: 'edge',
        style: {
          'curve-style': 'bezier',
          'target-arrow-shape': 'triangle',
          'line-color': '#9ca3af',
          'target-arrow-color': '#9ca3af',
          width: 2
        }
      }
    ],
    layout: {
      name: 'breadthfirst',
      directed: true,
      spacingFactor: 1.5,
      orientation: 'horizontal'
    }
  })
}

// Watch workflow data and initialize/redraw as soon as it exists
watch(
  () => props.workflow,
  (newWorkflow) => {
    if (!newWorkflow.length) return
    if (!cy.value) {
      initCy()
    } else {
      cy.value.elements().remove()
      cy.value.add(buildElementsFromWorkflow(newWorkflow))
      cy.value.layout({
        name: 'breadthfirst',
        directed: true,
        spacingFactor: 1.5,
        orientation: 'horizontal'
      }).run()
    }
  },
  { deep: true, immediate: true }
)
</script>

<style scoped>
.cy-container {
  width: 100%;
  height: 600px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}
</style>
