import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const distDir = path.join(root, 'dist')
const routesToPrerender = ['/', '/trayectoria', '/proyectos', '/servicios', '/contacto']

async function prerender() {
  const vite = await createServer({
    root,
    logLevel: 'silent',
    server: { middlewareMode: true },
    appType: 'custom'
  })

  try {
    const { render } = await vite.ssrLoadModule('/src/entry-server.js')
    const templatePath = path.join(distDir, 'index.html')
    const template = fs.readFileSync(templatePath, 'utf-8')

    for (const route of routesToPrerender) {
      const appHtml = await render(route)
      const html = template.replace('<!--ssr-outlet-->', appHtml)

      if (route === '/') {
        fs.writeFileSync(templatePath, html, 'utf-8')
        // Crear 404.html para soporte de rutas limpias en GitHub Pages
        fs.writeFileSync(path.join(distDir, '404.html'), html, 'utf-8')
      } else {
        const routeDir = path.join(distDir, route.slice(1))
        fs.mkdirSync(routeDir, { recursive: true })
        fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8')
      }
      console.log(`✓ Página estática generada: ${route}`)
    }
  } finally {
    await vite.close()
  }
}

prerender()