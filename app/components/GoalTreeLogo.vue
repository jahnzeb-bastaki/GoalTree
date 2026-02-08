<template>
  <section class="logo" aria-labelledby="goal-tree-heading">
    <img src="/imgs/tree.png" alt="GoalTree branching tree logo" class="logo__image" />
    <p id="goal-tree-heading" class="logo__title">{{ title }}</p>
  </section>
</template>

<script setup lang="ts">
import { toRefs } from 'vue';

const props = withDefaults(defineProps<{ title?: string }>(), {
  title: 'GoalTree',
});

const { title } = toRefs(props);
</script>

<style scoped>
.logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1rem;
}

.logo__image {
  width: min(240px, 50vw);
  height: auto;
}

.logo__title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 700;
  color: #1a1a1a;
}
</style>
