<template>
  <div>
    <h1>Workflow Dependency Graph</h1>
    <WorkflowGraph v-if="workflowData.length" :workflow="workflowData" />
    <p v-else>Generating workflow…</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import WorkflowGraph from '~/components/WorkflowGraph.client.vue'
import { useNodeStore } from '~/store/node'

const nodeStore = useNodeStore()

// Fully reactive workflow
const workflowData = computed(() => nodeStore.getNodes)
</script>
