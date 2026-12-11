<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { PROJECTS_REEL } from '../data/portfolioData.js'

const activeIndex = ref(0)
const isPlaying = ref(true)
const progress = ref(0)
let rafId = null
let lastTimestamp = null

const currentProject = computed(() => PROJECTS_REEL[activeIndex.value])

function selectScene(index) {
  activeIndex.value = index
  progress.value = 0
  lastTimestamp = performance.now()
}

function togglePlay() {
  isPlaying.value = !isPlaying.value
  if (isPlaying.value) {
    lastTimestamp = performance.now()
  }
}

function tick(now) {
  if (isPlaying.value) {
    if (!lastTimestamp) lastTimestamp = now
    const delta = now - lastTimestamp
    lastTimestamp = now

    const duration = currentProject.value.duration
    progress.value += (delta / duration) * 100

    if (progress.value >= 100) {
      progress.value = 0
      activeIndex.value = (activeIndex.value + 1) % PROJECTS_REEL.length
    }
  }
  rafId = requestAnimationFrame(tick)
}

onMounted(() => {
  rafId = requestAnimationFrame(tick)
})

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <section id="proyectos" class="section">
    <div class="container">
      <span class="section-eyebrow">Portafolio Destacado · Interactive Reel</span>
      <h2 class="section-title">Proyectos reales desplegados en producción</h2>
      <p class="section-lead">
        Presentación interactiva acelerada por GPU (sin archivos de video pesados) mostrando mis plataformas reales en GitHub.
      </p>

      <div class="reel-shell">
        <div class="reel-controls">
          <div class="scene-tabs" role="tablist" aria-label="Escenas de proyectos">
            <button
              v-for="(proj, idx) in PROJECTS_REEL"
              :key="proj.id"
              role="tab"
              :aria-selected="activeIndex === idx"
              class="scene-tab"
              :class="{ active: activeIndex === idx }"
              @click="selectScene(idx)"
            >
              <span class="scene-title">0{{ idx + 1 }}. {{ proj.title }}</span>
              <span class="progress-track">
                <span
                  class="progress-fill"
                  :style="{
                    transform: `scaleX(${activeIndex === idx ? progress / 100 : activeIndex > idx ? 1 : 0})`
                  }"
                ></span>
              </span>
            </button>
          </div>

          <button
            type="button"
            class="play-toggle"
            @click="togglePlay"
            :aria-label="isPlaying ? 'Pausar presentación' : 'Reproducir presentación'"
          >
            {{ isPlaying ? '❚❚ Pausar' : '▶ Reproducir' }}
          </button>
        </div>

        <div class="reel-stage">
          <Transition name="scene-fade" mode="out-in">
            <div :key="currentProject.id" class="scene-grid">
              <div class="scene-info">
                <span class="scene-cat" :style="{ color: currentProject.themeColor }">
                  {{ currentProject.category }}
                </span>
                <h3>{{ currentProject.title }}</h3>
                <p>{{ currentProject.description }}</p>

                <div class="metrics-row">
                  <div v-for="m in currentProject.metrics" :key="m.label" class="metric-box">
                    <strong>{{ m.value }}</strong>
                    <span>{{ m.label }}</span>
                  </div>
                </div>

                <div class="tag-row">
                  <span v-for="tag in currentProject.tags" :key="tag" class="tech-tag">{{ tag }}</span>
                </div>

                <div class="scene-links">
                  <a :href="currentProject.liveUrl" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                    Ver Proyecto en Vivo ↗
                  </a>
                  <a :href="currentProject.repoUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                    Repositorio GitHub
                  </a>
                </div>
              </div>

              <div class="browser-mockup" :style="{ '--scene-accent': currentProject.themeColor }">
                <div class="browser-bar">
                  <span class="dots"><i></i><i></i><i></i></span>
                  <span class="url-bar">{{ currentProject.liveUrl.replace('https://', '') }}</span>
                </div>
                <div class="browser-canvas">
                  <div class="mock-hero-banner">
                    <span class="mock-pill">Vue 3 + Vite · 100/100 Lighthouse</span>
                    <div class="mock-title">{{ currentProject.title }}</div>
                    <div class="mock-sub">{{ currentProject.category }}</div>
                  </div>
                  <div class="mock-cards">
                    <div class="mock-card" v-for="m in currentProject.metrics" :key="m.label">
                      <span class="mock-num">{{ m.value }}</span>
                      <span class="mock-lbl">{{ m.label }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.reel-shell {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}
.reel-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: var(--bg-subtle);
  border-bottom: 1px solid var(--border-subtle);
}
.scene-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  flex: 1;
}
.scene-tab {
  background: transparent;
  border: none;
  text-align: left;
  cursor: pointer;
  padding: 0.35rem 0;
  color: var(--text-secondary);
}
.scene-tab.active {
  color: var(--text-primary);
  font-weight: 600;
}
.scene-title {
  display: block;
  font-size: 0.82rem;
  margin-bottom: 0.4rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.progress-track {
  display: block;
  height: 3px;
  background: var(--border-subtle);
  border-radius: 3px;
  overflow: hidden;
}
.progress-fill {
  display: block;
  width: 100%;
  height: 100%;
  background: var(--accent-tech);
  transform-origin: left center;
  will-change: transform;
}
.play-toggle {
  padding: 0.4rem 0.85rem;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  cursor: pointer;
}
.reel-stage {
  padding: 2.25rem;
}
.scene-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 2.5rem;
  align-items: center;
}
.scene-cat {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 600;
}
.scene-info h3 {
  font-family: var(--font-serif);
  font-size: 1.75rem;
  margin: 0.35rem 0 0.85rem;
}
.scene-info p {
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}
.metrics-row {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.25rem;
}
.metric-box {
  background: var(--bg-subtle);
  padding: 0.65rem 1rem;
  border-radius: 10px;
  min-width: 92px;
}
.metric-box strong {
  display: block;
  font-family: var(--font-mono);
  font-size: 1.05rem;
  color: var(--text-primary);
}
.metric-box span {
  font-size: 0.75rem;
  color: var(--text-secondary);
}
.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.75rem;
}
.tech-tag {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding: 0.25rem 0.65rem;
  border-radius: 6px;
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
}
.scene-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.browser-mockup {
  border: 1px solid var(--border-subtle);
  border-radius: 14px;
  overflow: hidden;
  background: var(--bg-primary);
  box-shadow: var(--shadow-sm);
}
.browser-bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.9rem;
  background: var(--bg-subtle);
  border-bottom: 1px solid var(--border-subtle);
}
.dots {
  display: flex;
  gap: 5px;
}
.dots i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--text-secondary);
  opacity: 0.4;
}
.url-bar {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--text-secondary);
  background: var(--bg-surface);
  padding: 0.2rem 0.6rem;
  border-radius: 5px;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.browser-canvas {
  padding: 1.5rem;
}
.mock-hero-banner {
  padding: 1.35rem;
  border-radius: 12px;
  background: color-mix(in srgb, var(--scene-accent) 12%, var(--bg-surface));
  border: 1px solid color-mix(in srgb, var(--scene-accent) 30%, transparent);
  margin-bottom: 1rem;
}
.mock-pill {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--scene-accent);
  font-weight: 600;
}
.mock-title {
  font-weight: 700;
  font-size: 1.1rem;
  margin-top: 0.35rem;
}
.mock-sub {
  font-size: 0.8rem;
  color: var(--text-secondary);
}
.mock-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.65rem;
}
.mock-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
  padding: 0.75rem;
  text-align: center;
}
.mock-num {
  display: block;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--scene-accent);
}
.mock-lbl {
  font-size: 0.7rem;
  color: var(--text-secondary);
}
.scene-fade-enter-active,
.scene-fade-leave-active {
  transition: opacity 0.28s ease, transform 0.28s ease;
}
.scene-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.scene-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
@media (max-width: 860px) {
  .scene-grid {
    grid-template-columns: 1fr;
  }
  .scene-tabs {
    grid-template-columns: 1fr;
  }
}
</style>
