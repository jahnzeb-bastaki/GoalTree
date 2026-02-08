<template>
  <main class="login-page">
    <section class="login-card" aria-label="GoalTree login">
      <div class="logo-column">
        <GoalTreeLogo />
      </div>

      <div class="divider" aria-hidden="true"></div>

      <div class="action-column">
        <p class="action-hint">Log in to continue</p>
        <AuthProviderButton label="Continue with Auth0" href="/auth/auth0" />
        <p class="action-note">Switch providers by updating the button props later.</p>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts"></script>

<style scoped>
:global(body) {
  margin: 0;
  font-family: 'Helvetica Neue', 'Segoe UI', system-ui, -apple-system, sans-serif;
  background: #fbf7ef;
}

.login-page {
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: #fbf7ef;
}

.login-card {
  width: min(960px, 100%);
  background: #fffefa;
  border-radius: 32px;
  padding: clamp(1.75rem, 5vw, 4.25rem);
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: clamp(1.75rem, 5vw, 3.5rem);
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.08);
}

.logo-column {
  display: flex;
  justify-content: center;
}

.divider {
  width: 1px;
  height: 65%;
  background: rgba(0, 0, 0, 0.12);
}

.action-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.25rem;
}

.action-hint {
  font-size: 1.25rem;
  color: #6f6c68;
  margin: 0;
  font-weight: 600;
}

.action-note {
  font-size: 1.05rem;
  color: #9c968f;
  margin: 0;
}

@media (max-width: 768px) {
  .login-card {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .divider {
    display: none;
  }
}
</style>
