<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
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
let pointer = {
  x: -999,
  y: -999,
  prevX: -999,
  prevY: -999,
  speed: 0,
  pressure: 0,
  isDown: false,
  downStart: 0
}
let triggerCorticalWave = null

const modePalettes = {
  all: { soma: '#0284C7', spike: '#F59E0B', glow: '#38BDF8' },
  tech: { soma: '#0284C7', spike: '#38BDF8', glow: '#7DD3FC' },
  mind: { soma: '#0D9488', spike: '#F59E0B', glow: '#2DD4BF' },
  social: { soma: '#EA580C', spike: '#38BDF8', glow: '#FB923C' },
  health: { soma: '#7C3AED', spike: '#10B981', glow: '#A78BFA' },
  visual: { soma: '#DB2777', spike: '#F59E0B', glow: '#F472B6' }
}

function getEffectivePressure(e) {
  // Si el dispositivo tiene sensor de presión real (stylus, Force Touch, táctil)
  if (typeof e.pressure === 'number' && e.pressure > 0 && e.pressure !== 0.5) {
    return Math.min(1.6, Math.max(0.35, e.pressure * 1.5))
  }
  // Si es mouse convencional y está presionado, la fuerza crece progresivamente con la duración
  if (pointer.isDown && pointer.downStart > 0) {
    const heldMs = performance.now() - pointer.downStart
    return Math.min(1.6, 0.65 + heldMs / 750)
  }
  return 0.45
}

function handlePointerMove(e) {
  const rect = canvasRef.value?.getBoundingClientRect()
  if (!rect) return
  const nx = e.clientX - rect.left
  const ny = e.clientY - rect.top

  if (pointer.x !== -999) {
    const rawSpeed = Math.hypot(nx - pointer.x, ny - pointer.y)
    // Suavizado exponencial de la velocidad del puntero
    pointer.speed = pointer.speed * 0.65 + rawSpeed * 0.35
  }

  pointer.prevX = pointer.x
  pointer.prevY = pointer.y
  pointer.x = nx
  pointer.y = ny
  pointer.pressure = getEffectivePressure(e)
}

function handlePointerDown(e) {
  const rect = canvasRef.value?.getBoundingClientRect()
  if (!rect) return
  pointer.isDown = true
  pointer.downStart = performance.now()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const p = getEffectivePressure(e)
  pointer.pressure = p

  if (triggerCorticalWave) {
    triggerCorticalWave(x, y, 150 + p * 120, p)
  }
}

function handlePointerUp() {
  pointer.isDown = false
  pointer.downStart = 0
  pointer.pressure = 0.45
}

function handlePointerLeave() {
  pointer.x = -999
  pointer.y = -999
  pointer.speed = 0
  pointer.isDown = false
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const ctx = canvas.getContext('2d')
  let width = (canvas.width = canvas.offsetWidth)
  let height = (canvas.height = canvas.offsetHeight)

  const neuronCount = Math.min(28, Math.max(15, Math.floor((width * height) / 29000)))
  const neurons = Array.from({ length: neuronCount }, (_, id) => {
    const dendrites = Array.from({ length: 4 }, (_, d) => {
      const baseAngle = (Math.PI * 2 * d) / 4 + (Math.random() - 0.5) * 1.1
      return {
        angle: baseAngle,
        len: 15 + Math.random() * 18,
        curve1: (Math.random() - 0.5) * 20,
        curve2: (Math.random() - 0.5) * 20
      }
    })
    return {
      id,
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      wanderAngle: Math.random() * Math.PI * 2,
      phaseOffset: Math.random() * Math.PI * 2,
      radius: 3 + Math.random() * 1.8,
      charge: 0,
      membranePotential: Math.random() * 0.3, // potencial subumbral fluctuante
      refractory: 0,
      dendrites,
      synapses: []
    }
  })

  // Conexiones axónicas con geometría semiparabólica / cortical asimétrica
  neurons.forEach((n, i) => {
    const candidates = neurons
      .map((m, j) => ({ j, dist: Math.hypot(n.x - m.x, n.y - m.y) }))
      .filter(item => item.j !== i && item.dist < 300)
      .sort(() => Math.random() - 0.5) // orden estocástico, no estrictamente por distancia
      .slice(0, 2 + Math.floor(Math.random() * 2))

    n.synapses = candidates.map(nb => {
      const archSign = Math.random() > 0.5 ? 1 : -1
      return {
        target: nb.j,
        // Dos puntos de control para formar arcos semiparabólicos / circunvoluciones corticales
        arch1: archSign * (45 + Math.random() * 65),
        arch2: archSign * (25 + Math.random() * 55) * (Math.random() > 0.35 ? 1 : -0.6),
        t1: 0.25 + Math.random() * 0.2,
        t2: 0.6 + Math.random() * 0.22,
        wobbleFreq: 0.0006 + Math.random() * 0.0008,
        weight: 0.45 + Math.random() * 0.55, // eficacia sináptica variable
        flash: 0
      }
    })
  })

  const pulses = []
  const pendingSpikes = []

  function fireNeuron(neuronIndex, intensity = 0.85, speedFactor = 1) {
    const n = neurons[neuronIndex]
    if (!n || n.refractory > 0) return

    n.charge = Math.min(1.4, intensity)
    n.membranePotential = 0
    // Periodo refractario más largo e irregular (biológico)
    n.refractory = 85 + Math.floor(Math.random() * 45)

    n.synapses.forEach(syn => {
      // Transmisión sináptica estocástica: depende de la fuerza del estímulo y eficacia sináptica
      const transmissionProb = Math.min(0.96, syn.weight * (0.55 + intensity * 0.45))
      if (Math.random() > transmissionProb) return

      // Retardo sináptico aleatorio antes de iniciar el viaje por el axón
      const delayFrames = Math.floor(Math.random() * 14)
      pendingSpikes.push({
        delay: delayFrames,
        from: neuronIndex,
        to: syn.target,
        syn,
        // Velocidad lenta y orgánica modulada por la velocidad/presión del estímulo
        speed: (0.009 + Math.random() * 0.006) * speedFactor,
        intensity
      })
    })
  }

  triggerCorticalWave = (cx, cy, radius, pressure) => {
    neurons.forEach((n, idx) => {
      const d = Math.hypot(n.x - cx, n.y - cy)
      if (d < radius) {
        const falloff = 1 - d / radius
        const delay = Math.floor((d / radius) * 18)
        setTimeout(() => {
          fireNeuron(idx, Math.min(1.4, (0.6 + falloff * 0.6) * pressure), 0.9 + pressure * 0.35)
        }, delay * 16)
      }
    })
  }

  const onResize = () => {
    if (!canvas) return
    width = canvas.width = canvas.offsetWidth
    height = canvas.height = canvas.offsetHeight
  }
  window.addEventListener('resize', onResize, { passive: true })

  // Evaluación de curva cúbica de Bézier para trayectoria semiparabólica / cortical
  function getCubicPoint(p0, p1, p2, p3, t) {
    const inv = 1 - t
    const inv2 = inv * inv
    const t2 = t * t
    return {
      x: inv2 * inv * p0.x + 3 * inv2 * t * p1.x + 3 * inv * t2 * p2.x + t2 * t * p3.x,
      y: inv2 * inv * p0.y + 3 * inv2 * t * p1.y + 3 * inv * t2 * p2.y + t2 * t * p3.y
    }
  }

  function getAxonControlPoints(n, target, syn, time) {
    const dx = target.x - n.x
    const dy = target.y - n.y
    const dist = Math.hypot(dx, dy) || 1
    const nx = -dy / dist
    const ny = dx / dist

    const breathe1 = Math.sin(time * syn.wobbleFreq + n.phaseOffset) * 14
    const breathe2 = Math.cos(time * syn.wobbleFreq * 1.3 + target.phaseOffset) * 14

    const cp1 = {
      x: n.x + dx * syn.t1 + nx * (syn.arch1 + breathe1),
      y: n.y + dy * syn.t1 + ny * (syn.arch1 + breathe1)
    }
    const cp2 = {
      x: n.x + dx * syn.t2 + nx * (syn.arch2 + breathe2),
      y: n.y + dy * syn.t2 + ny * (syn.arch2 + breathe2)
    }
    return { cp1, cp2, dist }
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height)
    const pal = modePalettes[props.activeMode] || modePalettes.all

    // Decaimiento gradual de velocidad del puntero
    pointer.speed *= 0.92
    if (pointer.isDown && pointer.downStart > 0) {
      pointer.pressure = Math.min(1.6, 0.65 + (performance.now() - pointer.downStart) / 750)
    }

    // Procesar retardos sinápticos pendientes
    for (let s = pendingSpikes.length - 1; s >= 0; s--) {
      pendingSpikes[s].delay--
      if (pendingSpikes[s].delay <= 0) {
        const sp = pendingSpikes[s]
        pulses.push({
          from: sp.from,
          to: sp.to,
          syn: sp.syn,
          t: 0,
          speed: sp.speed,
          intensity: sp.intensity
        })
        pendingSpikes.splice(s, 1)
      }
    }

    // 1. Movimiento browniano lento + excitación modulada por velocidad y presión del mouse
    const stimulusRadius = 75 + Math.min(95, pointer.speed * 2.2) + pointer.pressure * 38
    const stimulusIntensity = Math.min(1.4, 0.55 + pointer.speed * 0.025 + pointer.pressure * 0.45)
    const speedFactor = Math.min(1.75, 0.8 + pointer.speed * 0.022 + pointer.pressure * 0.25)

    for (let i = 0; i < neurons.length; i++) {
      const n = neurons[i]

      // Deriva orgánica no lineal (caminata aleatoria suave)
      n.wanderAngle += (Math.random() - 0.5) * 0.08
      n.vx = n.vx * 0.96 + Math.cos(n.wanderAngle) * 0.008
      n.vy = n.vy * 0.96 + Math.sin(n.wanderAngle) * 0.008
      n.x += n.vx
      n.y += n.vy

      if (n.x < 25) n.vx += 0.015
      if (n.x > width - 25) n.vx -= 0.015
      if (n.y < 25) n.vy += 0.015
      if (n.y > height - 25) n.vy -= 0.015

      if (n.charge > 0) n.charge = Math.max(0, n.charge - 0.016)
      if (n.refractory > 0) n.refractory--

      // Ruido sináptico espontáneo ocasional (actividad basal del cerebro)
      if (n.refractory === 0 && Math.random() < 0.00045) {
        fireNeuron(i, 0.65, 0.85)
      }

      const distMouse = Math.hypot(pointer.x - n.x, pointer.y - n.y)
      if (distMouse < stimulusRadius && n.refractory === 0) {
        // Sumación gradual según proximidad, velocidad y presión
        const proximity = 1 - distMouse / stimulusRadius
        n.membranePotential += proximity * (0.04 + pointer.speed * 0.006 + pointer.pressure * 0.05)
        if (n.membranePotential >= 0.45) {
          fireNeuron(i, stimulusIntensity, speedFactor)
        }
      } else {
        n.membranePotential = Math.max(0, n.membranePotential - 0.01)
      }
    }

    // 2. Dibujar axones curvilíneos (trayectorias semiparabólicas / surcos corticales)
    for (let i = 0; i < neurons.length; i++) {
      const n = neurons[i]
      for (const syn of n.synapses) {
        const target = neurons[syn.target]
        const { cp1, cp2, dist } = getAxonControlPoints(n, target, syn, time)
        if (dist > 370) continue

        if (syn.flash > 0) syn.flash = Math.max(0, syn.flash - 0.025)

        const endPt = getCubicPoint(n, cp1, cp2, target, 0.92)

        ctx.beginPath()
        ctx.moveTo(n.x, n.y)
        ctx.bezierCurveTo(cp1.x, cp1.y, cp2.x, cp2.y, endPt.x, endPt.y)
        ctx.strokeStyle = syn.flash > 0.1 ? pal.spike : pal.soma
        ctx.globalAlpha = (1 - dist / 370) * (0.14 + syn.flash * 0.48)
        ctx.lineWidth = syn.flash > 0.1 ? 1.65 : 0.95
        ctx.stroke()

        // Botón terminal sináptico
        ctx.beginPath()
        ctx.arc(endPt.x, endPt.y, syn.flash > 0.1 ? 2.7 : 1.5, 0, Math.PI * 2)
        ctx.fillStyle = syn.flash > 0.1 ? pal.spike : pal.soma
        ctx.globalAlpha = (1 - dist / 370) * (0.26 + syn.flash * 0.72)
        ctx.fill()
      }
    }

    // 3. Dibujar potenciales de acción viajando por la trayectoria curva
    for (let p = pulses.length - 1; p >= 0; p--) {
      const pulse = pulses[p]
      pulse.t += pulse.speed

      const n = neurons[pulse.from]
      const target = neurons[pulse.to]
      const { cp1, cp2 } = getAxonControlPoints(n, target, pulse.syn, time)

      if (pulse.t >= 0.92) {
        pulse.syn.flash = Math.min(1, pulse.intensity)
        // Propagación en cadena con atenuación natural e incertidumbre
        if (pulse.intensity > 0.42 && Math.random() < 0.78) {
          fireNeuron(pulse.to, pulse.intensity * (0.62 + Math.random() * 0.16), 0.95)
        }
        pulses.splice(p, 1)
        continue
      }

      // Dibujar estela curva siguiendo exactamente la curvatura de Bézier
      const segments = 6
      const tailSpan = 0.16
      for (let s = 0; s < segments; s++) {
        const tA = Math.max(0, pulse.t - (tailSpan * (s + 1)) / segments)
        const tB = Math.max(0, pulse.t - (tailSpan * s) / segments)
        const ptA = getCubicPoint(n, cp1, cp2, target, tA)
        const ptB = getCubicPoint(n, cp1, cp2, target, tB)

        ctx.beginPath()
        ctx.moveTo(ptA.x, ptA.y)
        ctx.lineTo(ptB.x, ptB.y)
        ctx.strokeStyle = s < 2 ? pal.spike : pal.glow
        ctx.globalAlpha = (1 - s / segments) * 0.9
        ctx.lineWidth = 2.6 - s * 0.25
        ctx.stroke()
      }

      // Frente de onda del potencial de acción
      const head = getCubicPoint(n, cp1, cp2, target, pulse.t)
      ctx.beginPath()
      ctx.arc(head.x, head.y, 2.8 + pulse.intensity * 0.8, 0, Math.PI * 2)
      ctx.fillStyle = pal.spike
      ctx.globalAlpha = 0.98
      ctx.fill()
    }

    // 4. Dibujar somas neuronales y dendritas curvas
    for (const n of neurons) {
      for (const d of n.dendrites) {
        const dx = n.x + Math.cos(d.angle) * d.len
        const dy = n.y + Math.sin(d.angle) * d.len
        const c1x = n.x + (dx - n.x) * 0.35 - Math.sin(d.angle) * d.curve1
        const c1y = n.y + (dy - n.y) * 0.35 + Math.cos(d.angle) * d.curve1
        const c2x = n.x + (dx - n.x) * 0.75 + Math.sin(d.angle) * d.curve2
        const c2y = n.y + (dy - n.y) * 0.75 - Math.cos(d.angle) * d.curve2

        ctx.beginPath()
        ctx.moveTo(n.x, n.y)
        ctx.bezierCurveTo(c1x, c1y, c2x, c2y, dx, dy)
        ctx.strokeStyle = n.charge > 0.2 ? pal.spike : pal.soma
        ctx.globalAlpha = 0.2 + n.charge * 0.5
        ctx.lineWidth = 0.85
        ctx.stroke()
      }

      if (n.charge > 0.04) {
        const haloRadius = n.radius * (4.5 + n.charge * 2.5)
        const halo = ctx.createRadialGradient(n.x, n.y, 1, n.x, n.y, haloRadius)
        halo.addColorStop(0, pal.spike)
        halo.addColorStop(0.45, pal.glow)
        halo.addColorStop(1, 'transparent')
        ctx.beginPath()
        ctx.arc(n.x, n.y, haloRadius, 0, Math.PI * 2)
        ctx.fillStyle = halo
        ctx.globalAlpha = Math.min(0.75, n.charge * 0.58)
        ctx.fill()
      }

      ctx.beginPath()
      ctx.arc(n.x, n.y, n.radius + n.charge * 1.4, 0, Math.PI * 2)
      ctx.fillStyle = n.charge > 0.35 ? pal.spike : pal.soma
      ctx.globalAlpha = 0.42 + Math.min(0.58, n.charge * 0.5)
      ctx.fill()
    }

    ctx.globalAlpha = 1
    animId = requestAnimationFrame(draw)
  }

  setTimeout(() => fireNeuron(Math.floor(Math.random() * neurons.length), 0.8, 0.85), 600)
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
    @pointermove="handlePointerMove"
    @pointerdown="handlePointerDown"
    @pointerup="handlePointerUp"
    @pointerleave="handlePointerLeave"
  >
    <canvas ref="canvasRef" class="neural-canvas" aria-hidden="true"></canvas>

    <div class="container hero-container">
      <div class="intent-bar" role="tablist" :aria-label="I18N[lang].hero.exploreLabel">
        <span class="intent-label">{{ I18N[lang].hero.exploreLabel }}</span>
        <button
          v-for="mode in I18N[lang].modes"
          :key="mode.id"
          role="tab"
          :aria-selected="activeMode === mode.id"
          class="intent-pill"
          :class="{ active: activeMode === mode.id }"
          @pointerdown.stop
          @click.stop="emit('select-mode', mode.id)"
        >
          {{ mode.label }}
        </button>
      </div>

      <div class="hero-grid">
        <Transition name="hero-swap" mode="out-in">
          <div :key="currentContent.id + lang" class="hero-copy">
            <span class="hero-badge">{{ currentContent.badge }}</span>
            <h1 class="hero-title">{{ currentContent.headline }}</h1>
            <p class="hero-sub">{{ currentContent.subheadline }}</p>

            <div class="hero-actions">
              <RouterLink to="/servicios" class="btn btn-primary" @pointerdown.stop @click.stop>{{ I18N[lang].hero.ctaPrimary }}</RouterLink>
              <RouterLink to="/proyectos" class="btn btn-outline" @pointerdown.stop @click.stop>{{ I18N[lang].hero.ctaSecondary }}</RouterLink>
            </div>

            <div class="hero-meta">
              <span>{{ I18N[lang].hero.location }}</span>
              <span>🌐 ES · EN · FR · PT · IT</span>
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