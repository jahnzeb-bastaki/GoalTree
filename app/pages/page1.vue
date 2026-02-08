<template>
  <div>
    <button @click="runTest">Run Test</button>
    <div v-if="loading">Loading...</div>
    <div v-if="error">Error: {{ error.message }}</div>
    <div v-if="response">
      <pre>{{ JSON.stringify(response, null, 2) }}</pre>
    </div>
  </div>
</template>

<script setup lang="ts">
import { test } from "~/composables/test";

const { response, loading, error, runTest } = test();
</script>

<style scoped>
/* Your styles here */
</style>

