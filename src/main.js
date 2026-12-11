import { createSSRApp, createApp } from 'vue'
import App from './App.vue'
import './assets/main.css'

export function createPortfolioApp() {
  return createSSRApp(App)
}

if (typeof window !== 'undefined') {
  const container = document.getElementById('app')
  if (container && container.innerHTML.trim().length > 0) {
    createSSRApp(App).mount('#app')
  } else {
    createApp(App).mount('#app')
  }
}
