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