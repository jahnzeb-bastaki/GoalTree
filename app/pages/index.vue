<script setup lang="ts">
definePageMeta({
  middleware: ['redirect-to-login'],
});
</script>

<template>
  <section class="redirect-message" aria-live="polite">
    Redirecting to login...
  </section>
</template>

<style scoped>
.redirect-message {
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  color: #6f6c68;
}
</style>
