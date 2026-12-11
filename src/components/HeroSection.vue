<script setup>
import { computed, ref, onMounted, onUnmounted, watch } from 'vue'
import { PROFILE_MODES } from '../data/portfolioData.js'

const props = defineProps({
  activeMode: { type: String, required: true }
})
const emit = defineEmits(['select-mode'])

const currentContent = computed(() =>
  PROFILE_MODES.find(m => m.id === props.activeMode) || PROFILE_MODES[0]
)

const canvasRef = ref(null)
let animId = null
let mouse = { x: -999, y: -999 }

const modeColors = {
  all: '#0284C7',
  tech: '#38BDF8',
  mind: '#0D9488',
  health: '#8B5CF6'
}

function handleMouseMove(e) {
  const rect = canvasRef.value?.getBoundingClientRect()
  if (!rect) return
  mouse.x = e.clientX - rect.left
  mouse.y = e.clientY - rect.top
}

function handleMouseLeave() {
  mouse.x = -999
  mouse.y = -999
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const ctx = canvas.getContext('2d')
  let width = (canvas.width = canvas.offsetWidth)
  let height = (canvas.height = canvas.offsetHeight)

  const nodeCount = Math.min(38, Math.floor((width * height) / 18000))
  const nodes = Array.from({ length: nodeCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.55,
    vy: (Math.random() - 0.5) * 0.55,
    r: Math.random() * 2 + 1.5
  }))

  const onResize = () => {
    if (!canvas) return
    width = canvas.width = canvas.offsetWidth
    height = canvas.height = canvas.offsetHeight
  }
  window.addEventListener('resize', onResize, { passive: true })

  function draw() {
    ctx.clearRect(0, 0, width, height)
    const color = modeColors[props.activeMode] || '#0284C7'

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i]
      n.x += n.vx
      n.y += n.vy
      if (n.x < 0 || n.x > width) n.vx *= -1
      if (n.y < 0 || n.y > height) n.vy *= -1

      const dxMouse = mouse.x - n.x
      const dyMouse = mouse.y - n.y
      const distMouse = Math.hypot(dxMouse, dyMouse)
      if (distMouse < 140) {
        n.x -= dxMouse * 0.012
        n.y -= dyMouse * 0.012
      }

      ctx.beginPath()
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
      ctx.fillStyle = color
      ctx.globalAlpha = 0.45
      ctx.fill()

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j]
        const dist = Math.hypot(n.x - m.x, n.y - m.y)
        if (dist < 130) {
          ctx.beginPath()
          ctx.moveTo(n.x, n.y)
          ctx.lineTo(m.x, m.y)
          ctx.strokeStyle = color
          ctx.globalAlpha = (1 - dist / 130) * 0.22
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }

      if (distMouse < 160) {
        ctx.beginPath()
        ctx.moveTo(n.x, n.y)
        ctx.lineTo(mouse.x, mouse.y)
        ctx.strokeStyle = color
        ctx.globalAlpha = (1 - distMouse / 160) * 0.35
        ctx.lineWidth = 1.2
        ctx.stroke()
      }
    }
    ctx.globalAlpha = 1
    animId = requestAnimationFrame(draw)
  }

  animId = requestAnimationFrame(draw)

  onUnmounted(() => {
    window.removeEventListener('resize', onResize)
    if (animId) cancelAnimationFrame(animId)
  })
})
</script>

<template>
  <section class="hero" @mousemove="handleMouseMove" @mouseleave="handleMouseLeave">
    <canvas ref="canvasRef" class="neural-canvas" aria-hidden="true"></canvas>

    <div class="container hero-container">
      <div class="intent-bar" role="tablist" aria-label="Filtrar enfoque profesional">
        <span class="intent-label">Explorar perfil:</span>
        <button
          v-for="mode in PROFILE_MODES"
          :key="mode.id"
          role="tab"
          :aria-selected="activeMode === mode.id"
          class="intent-pill"
          :class="{ active: activeMode === mode.id }"
          @click="emit('select-mode', mode.id)"
        >
          {{ mode.label }}
        </button>
      </div>

      <div class="hero-grid">
        <Transition name="hero-swap" mode="out-in">
          <div :key="currentContent.id" class="hero-copy">
            <span class="hero-badge">{{ currentContent.badge }}</span>
            <h1 class="hero-title">{{ currentContent.headline }}</h1>
            <p class="hero-sub">{{ currentContent.subheadline }}</p>

            <div class="hero-actions">
              <a href="#servicios" class="btn btn-primary">Explorar 4 Ejes de Servicio</a>
              <a href="#proyectos" class="btn btn-outline">Ver Reel Interactivo</a>
            </div>

            <div class="hero-meta">
              <span>📍 Lima, Perú (Remoto Global)</span>
              <span>🌐 ES · EN · FR · PT</span>
              <span>⚡ 100/100 Google Lighthouse</span>
            </div>
          </div>
        </Transition>

        <aside class="hero-card interactive-tilt" aria-label="Síntesis de formación multidisciplinaria">
          <div class="card-header">
            <span class="status-dot"></span>
            <span>Jesús Alberto Jiménez Javeliano</span>
          </div>
          <ul class="pillar-list">
            <li>
              <strong>Tecnología & Sistemas</strong>
              <span>Téc. Desarrollo de Software (ISIL) · Est. Ing. de Sistemas (Escuela ISIL)</span>
            </li>
            <li>
              <strong>Psicología, Política Social & Neurociencias</strong>
              <span>Psicología y Maestría en Política Social (UNMSM) · Neurociencia (UNMSM) · Neurociencias (UPCH)</span>
            </li>
            <li>
              <strong>Fisioterapia & Bienestar</strong>
              <span>Téc. en Fisioterapia y Rehabilitación · Masoterapia Integral (Instituto San Pablo)</span>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding: 4rem 0 5rem;
  border-bottom: 1px solid var(--border-subtle);
}
.neural-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.hero-container {
  position: relative;
  z-index: 1;
}
.intent-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 2.5rem;
}
.intent-label {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-right: 0.25rem;
}
.intent-pill {
  padding: 0.45rem 1rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
  font-size: 0.84rem;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.18s ease, background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}
.intent-pill:hover {
  transform: translateY(-2px);
  border-color: var(--accent-tech);
  color: var(--text-primary);
}
.intent-pill.active {
  background: var(--text-primary);
  color: var(--bg-primary);
  border-color: var(--text-primary);
  box-shadow: 0 6px 18px -6px rgba(15, 23, 42, 0.35);
}
.hero-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.9fr;
  gap: 3rem;
  align-items: center;
}
.hero-badge {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent-mind);
  background: var(--accent-mind-soft);
  padding: 0.3rem 0.75rem;
  border-radius: 6px;
  margin-bottom: 1.1rem;
}
.hero-title {
  font-family: var(--font-serif);
  font-size: clamp(2.15rem, 4.3vw, 3.25rem);
  line-height: 1.12;
  letter-spacing: -0.025em;
  font-weight: 500;
  margin-bottom: 1.25rem;
}
.hero-sub {
  font-size: 1.06rem;
  color: var(--text-secondary);
  max-width: 60ch;
  margin-bottom: 2rem;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-bottom: 2rem;
}
.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  font-size: 0.82rem;
  color: var(--text-secondary);
  font-family: var(--font-mono);
}
.hero-card {
  background: color-mix(in srgb, var(--bg-surface) 92%, transparent);
  backdrop-filter: blur(10px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.75rem;
  box-shadow: var(--shadow-md);
}
.card-header {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 700;
  font-size: 0.95rem;
  padding-bottom: 1rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid var(--border-subtle);
}
.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #10B981;
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.2);
}
.pillar-list {
  list-style: none;
  display: grid;
  gap: 1rem;
}
.pillar-list li {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}
.pillar-list strong {
  font-size: 0.92rem;
  color: var(--text-primary);
}
.pillar-list span {
  font-size: 0.82rem;
  color: var(--text-secondary);
}
.hero-swap-enter-active,
.hero-swap-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.hero-swap-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.hero-swap-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
@media (max-width: 880px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
}
</style>
