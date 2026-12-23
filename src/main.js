import { createSSRApp } from 'vue'
import App from './App.vue'
import { createAppRouter } from './router/index.js'
import './assets/main.css'

export function createApp() {
  const app = createSSRApp(App)
  const router = createAppRouter()
  app.use(router)
  return { app, router }
}

if (typeof window !== 'undefined') {
  const { app, router } = createApp()
  router.isReady().then(() => {
    app.mount('#app')
  })
}
// Tracking SPA para GoatCounter en cada cambio de ruta
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({ path: location.pathname + location.search + location.hash });
    }
  });
}