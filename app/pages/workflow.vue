<template>
  <div>
    <h1>Workflow Dependency Graph</h1>

    <WorkflowGraph :workflow="workflowData" />
  </div>
</template>

<script setup>
import WorkflowGraph from '~/components/WorkflowGraph.client.vue'

const workflowData = [
  {
    id: 1,
    next_nodes: [2, 3],
    estimated_duration: '2h',
    task_description: 'Fetch data'
  },
  {
    id: 2,
    next_nodes: [4],
    estimated_duration: '1h',
    task_description: 'Normalize data'
  },
  {
    id: 3,
    next_nodes: [4],
    estimated_duration: '3h',
    task_description: 'Validate input'
  },
  {
    id: 4,
    next_nodes: [],
    estimated_duration: '30m',
    task_description: 'Store results'
  }
]
</script>