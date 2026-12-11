import { renderToString } from 'vue/server-renderer'
import { createApp } from './main.js'

export async function render(url = '/') {
  const { app, router } = createApp()
  await router.push(url)
  await router.isReady()
  return await renderToString(app)
}