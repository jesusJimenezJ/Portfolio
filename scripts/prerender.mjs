import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { renderToString } from 'vue/server-renderer'
import { createServer } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distPath = path.resolve(__dirname, '../dist')
const indexHtmlPath = path.join(distPath, 'index.html')

async function prerender() {
  console.log('Ejecutando prerenderizado estatico (SSG)...')
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom'
  })

  try {
    const { createPortfolioApp } = await vite.ssrLoadModule('/src/main.js')
    const app = createPortfolioApp()
    const appHtml = await renderToString(app)

    const template = fs.readFileSync(indexHtmlPath, 'utf-8')
    const finalHtml = template.replace('<div id="app"></div>', `<div id="app">${appHtml}</div>`)

    fs.writeFileSync(indexHtmlPath, finalHtml, 'utf-8')
    console.log('Prerenderizado completado en dist/index.html')
  } finally {
    await vite.close()
  }
}

prerender()
