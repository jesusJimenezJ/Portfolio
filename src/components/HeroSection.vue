<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { I18N } from '../data/i18nData.js'

const props = defineProps({
  activeMode: { type: String, required: true },
  lang: { type: String, required: true }
})
const emit = defineEmits(['select-mode'])

const currentContent = computed(() =>
  I18N[props.lang].modes.find(m => m.id === props.activeMode) || I18N[props.lang].modes[0]
)

const canvasRef = ref(null)
let animId = null
let mouse = { x: -999, y: -999 }
let triggerWave = null

const modePalettes = {
  all: { soma: '#0284C7', spike: '#F59E0B', glow: '#38BDF8' },
  tech: { soma: '#0284C7', spike: '#38BDF8', glow: '#7DD3FC' },
  mind: { soma: '#0D9488', spike: '#F59E0B', glow: '#2DD4BF' },
  social: { soma: '#EA580C', spike: '#38BDF8', glow: '#FB923C' },
  health: { soma: '#7C3AED', spike: '#10B981', glow: '#A78BFA' },
  visual: { soma: '#DB2777', spike: '#F59E0B', glow: '#F472B6' }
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

function handleCanvasClick(e) {
  const rect = canvasRef.value?.getBoundingClientRect()
  if (!rect || !triggerWave) return
  triggerWave(e.clientX - rect.left, e.clientY - rect.top, 220)
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const ctx = canvas.getContext('2d')
  let width = (canvas.width = canvas.offsetWidth)
  let height = (canvas.height = canvas.offsetHeight)

  const neuronCount = Math.min(30, Math.max(16, Math.floor((width * height) / 26000)))
  const neurons = Array.from({ length: neuronCount }, (_, id) => {
    const dendrites = Array.from({ length: 4 }, (_, d) => {
      const baseAngle = (Math.PI * 2 * d) / 4 + Math.random() * 0.7
      return {
        angle: baseAngle,
        len: 14 + Math.random() * 14,
        curve: (Math.random() - 0.5) * 12
      }
    })
    return {
      id,
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      radius: 3.2 + Math.random() * 1.8,
      charge: 0,
      refractory: 0,
      dendrites,
      synapses: []
    }
  })

  // Construir conexiones axónicas dirigidas (sinapsis)
  neurons.forEach((n, i) => {
    const neighbors = neurons
      .map((m, j) => ({ j, dist: Math.hypot(n.x - m.x, n.y - m.y) }))
      .filter(item => item.j !== i && item.dist < 260)
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 3)

    n.synapses = neighbors.map(nb => ({
      target: nb.j,
      bend: (Math.random() - 0.5) * 45,
      flash: 0
    }))
  })

  const pulses = []

  function fireNeuron(neuronIndex, intensity = 1) {
    const n = neurons[neuronIndex]
    if (!n || n.refractory > 0) return
    n.charge = intensity
    n.refractory = 55 // periodo refractario en frames

    n.synapses.forEach(syn => {
      pulses.push({
        from: neuronIndex,
        to: syn.target,
        syn,
        t: 0,
        speed: 0.024 + Math.random() * 0.012,
        intensity
      })
    })
  }

  triggerWave = (cx, cy, radius) => {
    neurons.forEach((n, idx) => {
      if (Math.hypot(n.x - cx, n.y - cy) < radius) {
        fireNeuron(idx, 1)
      }
    })
  }

  const onResize = () => {
    if (!canvas) return
    width = canvas.width = canvas.offsetWidth
    height = canvas.height = canvas.offsetHeight
  }
  window.addEventListener('resize', onResize, { passive: true })

  function getQuadPoint(x0, y0, cx, cy, x1, y1, t) {
    const inv = 1 - t
    return {
      x: inv * inv * x0 + 2 * inv * t * cx + t * t * x1,
      y: inv * inv * y0 + 2 * inv * t * cy + t * t * y1
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height)
    const pal = modePalettes[props.activeMode] || modePalettes.all

    // 1. Actualizar posiciones y detectar proximidad del cursor (estímulo umbral)
    for (let i = 0; i < neurons.length; i++) {
      const n = neurons[i]
      n.x += n.vx
      n.y += n.vy
      if (n.x < 20 || n.x > width - 20) n.vx *= -1
      if (n.y < 20 || n.y > height - 20) n.vy *= -1

      if (n.charge > 0) n.charge = Math.max(0, n.charge - 0.03)
      if (n.refractory > 0) n.refractory--

      const distMouse = Math.hypot(mouse.x - n.x, mouse.y - n.y)
      if (distMouse < 95 && n.refractory === 0) {
        fireNeuron(i, 1)
      }
    }

    // 2. Dibujar axones curvos y hendiduras sinápticas
    for (let i = 0; i < neurons.length; i++) {
      const n = neurons[i]
      for (const syn of n.synapses) {
        const target = neurons[syn.target]
        const dist = Math.hypot(target.x - n.x, target.y - n.y)
        if (dist > 340) continue

        if (syn.flash > 0) syn.flash = Math.max(0, syn.flash - 0.04)

        const midX = (n.x + target.x) / 2 - ((target.y - n.y) / dist) * syn.bend
        const midY = (n.y + target.y) / 2 + ((target.x - n.x) / dist) * syn.bend

        // Terminar axón justo antes del soma receptor (hendidura sináptica)
        const endPt = getQuadPoint(n.x, n.y, midX, midY, target.x, target.y, 0.91)

        ctx.beginPath()
        ctx.moveTo(n.x, n.y)
        ctx.quadraticCurveTo(midX, midY, endPt.x, endPt.y)
        ctx.strokeStyle = syn.flash > 0.1 ? pal.spike : pal.soma
        ctx.globalAlpha = (1 - dist / 340) * (0.14 + syn.flash * 0.45)
        ctx.lineWidth = syn.flash > 0.1 ? 1.6 : 0.9
        ctx.stroke()

        // Botón terminal sináptico
        ctx.beginPath()
        ctx.arc(endPt.x, endPt.y, syn.flash > 0.1 ? 2.6 : 1.5, 0, Math.PI * 2)
        ctx.fillStyle = syn.flash > 0.1 ? pal.spike : pal.soma
        ctx.globalAlpha = (1 - dist / 340) * (0.28 + syn.flash * 0.7)
        ctx.fill()
      }
    }

    // 3. Dibujar potenciales de acción viajando por los axones
    for (let p = pulses.length - 1; p >= 0; p--) {
      const pulse = pulses[p]
      pulse.t += pulse.speed

      const n = neurons[pulse.from]
      const target = neurons[pulse.to]
      const dist = Math.hypot(target.x - n.x, target.y - n.y) || 1
      const midX = (n.x + target.x) / 2 - ((target.y - n.y) / dist) * pulse.syn.bend
      const midY = (n.y + target.y) / 2 + ((target.x - n.x) / dist) * pulse.syn.bend

      if (pulse.t >= 0.91) {
        // Sinapsis activada: destello en hendidura y propagación atenuada
        pulse.syn.flash = 1
        if (pulse.intensity > 0.45) {
          fireNeuron(pulse.to, pulse.intensity * 0.65)
        }
        pulses.splice(p, 1)
        continue
      }

      // Estela eléctrica del potencial de acción
      const head = getQuadPoint(n.x, n.y, midX, midY, target.x, target.y, pulse.t)
      const tailT = Math.max(0, pulse.t - 0.14)
      const tail = getQuadPoint(n.x, n.y, midX, midY, target.x, target.y, tailT)

      const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y)
      grad.addColorStop(0, 'transparent')
      grad.addColorStop(0.6, pal.glow)
      grad.addColorStop(1, pal.spike)

      ctx.beginPath()
      ctx.moveTo(tail.x, tail.y)
      ctx.lineTo(head.x, head.y)
      ctx.strokeStyle = grad
      ctx.globalAlpha = 0.95
      ctx.lineWidth = 2.6
      ctx.stroke()

      // Núcleo brillante del impulso
      ctx.beginPath()
      ctx.arc(head.x, head.y, 3.2, 0, Math.PI * 2)
      ctx.fillStyle = pal.spike
      ctx.globalAlpha = 1
      ctx.fill()
    }

    // 4. Dibujar somas neuronales y dendritas
    for (const n of neurons) {
      // Dendritas ramificadas
      for (const d of n.dendrites) {
        const dx = n.x + Math.cos(d.angle) * d.len
        const dy = n.y + Math.sin(d.angle) * d.len
        const cx = (n.x + dx) / 2 - Math.sin(d.angle) * d.curve
        const cy = (n.y + dy) / 2 + Math.cos(d.angle) * d.curve

        ctx.beginPath()
        ctx.moveTo(n.x, n.y)
        ctx.quadraticCurveTo(cx, cy, dx, dy)
        ctx.strokeStyle = n.charge > 0.2 ? pal.spike : pal.soma
        ctx.globalAlpha = 0.22 + n.charge * 0.55
        ctx.lineWidth = 0.85
        ctx.stroke()
      }

      // Halo de despolarización del soma
      if (n.charge > 0.05) {
        const halo = ctx.createRadialGradient(n.x, n.y, 1, n.x, n.y, n.radius * 5.5)
        halo.addColorStop(0, pal.spike)
        halo.addColorStop(0.45, pal.glow)
        halo.addColorStop(1, 'transparent')
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.radius * 5.5, 0, Math.PI * 2)
        ctx.fillStyle = halo
        ctx.globalAlpha = n.charge * 0.65
        ctx.fill()
      }

      // Cuerpo celular (soma)
      ctx.beginPath()
      ctx.arc(n.x, n.y, n.radius + n.charge * 1.6, 0, Math.PI * 2)
      ctx.fillStyle = n.charge > 0.35 ? pal.spike : pal.soma
      ctx.globalAlpha = 0.45 + n.charge * 0.55
      ctx.fill()
    }

    ctx.globalAlpha = 1
    animId = requestAnimationFrame(draw)
  }

  // Disparo inicial sutil al cargar
  setTimeout(() => fireNeuron(0, 0.9), 400)
  animId = requestAnimationFrame(draw)

  onUnmounted(() => {
    window.removeEventListener('resize', onResize)
    if (animId) cancelAnimationFrame(animId)
  })
})
</script>

<template>
  <section
    class="hero"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
    @click="handleCanvasClick"
  >
    <canvas ref="canvasRef" class="neural-canvas" aria-hidden="true"></canvas>

    <div class="container hero-container">
      <div class="intent-bar" role="tablist" aria-label="Filtrar enfoque profesional">
        <span class="intent-label">{{ I18N[lang].hero.exploreLabel }}</span>
        <button
          v-for="mode in I18N[lang].modes"
          :key="mode.id"
          role="tab"
          :aria-selected="activeMode === mode.id"
          class="intent-pill"
          :class="{ active: activeMode === mode.id }"
          @click.stop="emit('select-mode', mode.id)"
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
              <a href="#servicios" class="btn btn-primary" @click.stop>{{ I18N[lang].hero.ctaPrimary }}</a>
              <a href="#proyectos" class="btn btn-outline" @click.stop>{{ I18N[lang].hero.ctaSecondary }}</a>
            </div>

            <div class="hero-meta">
              <span>{{ I18N[lang].hero.location }}</span>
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
              <strong>{{ I18N[lang].hero.cardTechTitle }}</strong>
              <span>{{ I18N[lang].hero.cardTechDesc }}</span>
            </li>
            <li>
              <strong>{{ I18N[lang].hero.cardMindTitle }}</strong>
              <span>{{ I18N[lang].hero.cardMindDesc }}</span>
            </li>
            <li>
              <strong>{{ I18N[lang].hero.cardHealthTitle }}</strong>
              <span>{{ I18N[lang].hero.cardHealthDesc }}</span>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  </section>
</template>