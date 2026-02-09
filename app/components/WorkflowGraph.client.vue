<template>
  <div ref="cyEl" class="cy-container"></div>
</template>

<script setup>
import { ref, shallowRef, onMounted, nextTick } from 'vue'
import cytoscape from 'cytoscape'
import { useNodeStore } from '~/store/node'

const store = useNodeStore()

const cyEl = ref(null)
const cy = shallowRef(null)

function buildElementsFromStore() {
  const data = store.tasks
  if (!Array.isArray(data) || !data.length) return []

  const nodes = []
  const edges = []

  for (const task of data) {
    nodes.push({
      data: {
        id: String(task.id),
        label: `#${task.id}\n${task.task_description}\n⏱ ${task.estimated_duration}`
      }
    })

    for (const nextId of task.next_nodes ?? []) {
      edges.push({
        data: {
          id: `${task.id}-${nextId}`,
          source: String(task.id),
          target: String(nextId)
        }
      })
    }
  }

  return [...nodes, ...edges]
}

function initCy() {
  if (!cyEl.value || cy.value) return

  cy.value = cytoscape({
    container: cyEl.value,
    elements: buildElementsFromStore(),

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
          'text-max-width': '140px',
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

onMounted(async () => {
  const maxRetries = 10;
  const intervalMs = 100;

  for (let i = 0; i < maxRetries; i++) {
    // Check if tasks exist
    if (store.tasks && store.tasks.length > 0) {
      initCy();
      return; // Exit loop once initialized
    }

    // Wait for the next tick and a small delay before trying again
    await nextTick();
    await new Promise(resolve => setTimeout(resolve, intervalMs));
  }

  // Optional: Handle the "empty" state if it never populates
  console.warn('Cytoscape initialization timed out: store.tasks is empty.');
});
</script>

<style scoped>
.cy-container {
  width: 100%;
  height: 600px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}
</style>
