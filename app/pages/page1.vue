<template>
  <div>
    <button @click="runAndRedirect">Run Test</button>

    <div v-if="loading">Loading...</div>
    <div v-if="error">Error: {{ error.message }}</div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from '#app'
import { test } from '~/composables/test'
import { useNodeStore } from '~/store/node'

const router = useRouter()
const store = useNodeStore()

const { response, loading, error, runTest } = test()

async function runAndRedirect() {
  await runTest()
  if (!response.value) return
  console.log(response.value)
  store.setNodes(response.value)
  router.push('/workflow')
}
</script>
