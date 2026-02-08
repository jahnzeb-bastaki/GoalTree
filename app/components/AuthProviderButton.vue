<template>
  <NuxtLink :to="href" class="auth-button" aria-label="Continue with selected provider">
    <span>{{ label }}</span>
  </NuxtLink>
</template>

<script setup lang="ts">
import { toRefs } from 'vue';

const props = withDefaults(
  defineProps<{
    label?: string;
    href?: string;
  }>(),
  {
    label: 'Continue with Auth0',
    href: '/auth/auth0',
  },
);

const { label, href } = toRefs(props);
</script>

<style scoped>
.auth-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 2.5rem;
  border-radius: 999px;
  background: #d6b5ff;
  color: #2f1c46;
  font-weight: 600;
  font-size: 1.05rem;
  text-decoration: none;
  box-shadow: 0 10px 25px rgba(137, 90, 255, 0.35);
  transition: transform 200ms ease, box-shadow 200ms ease, background 200ms ease;
}

.auth-button:focus,
.auth-button:hover {
  background: #c79eff;
  box-shadow: 0 12px 30px rgba(137, 90, 255, 0.45);
  transform: translateY(-2px);
}

.auth-button:focus-visible {
  outline: 3px solid rgba(137, 90, 255, 0.8);
  outline-offset: 4px;
}
</style>
