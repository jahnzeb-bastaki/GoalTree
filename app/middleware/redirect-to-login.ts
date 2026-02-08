import { defineNuxtRouteMiddleware, navigateTo } from "nuxt/app";

export default defineNuxtRouteMiddleware((to, from) => {
  const isLoggedIn = useState<boolean>('isLoggedIn').value;

  if (!isLoggedIn) {
    return navigateTo('/login', { replace: !isLoggedIn });
  }
  // if logged in, either allow or navigate with replace: false, etc.
});
