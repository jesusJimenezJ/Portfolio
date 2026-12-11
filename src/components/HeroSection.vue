<script setup>
import { computed } from 'vue'
import { PROFILE_MODES } from '../data/portfolioData.js'

const props = defineProps({
  activeMode: { type: String, required: true }
})
const emit = defineEmits(['select-mode'])

const currentContent = computed(() =>
  PROFILE_MODES.find(m => m.id === props.activeMode) || PROFILE_MODES[0]
)
</script>

<template>
  <section class="hero">
    <div class="container">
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
        <div class="hero-copy">
          <span class="hero-badge">{{ currentContent.badge }}</span>
          <h1 class="hero-title">{{ currentContent.headline }}</h1>
          <p class="hero-sub">{{ currentContent.subheadline }}</p>

          <div class="hero-actions">
            <a href="#servicios" class="btn btn-primary">Explorar 4 Ejes de Servicio</a>
            <a href="#proyectos" class="btn btn-outline">Ver Reel de Proyectos</a>
          </div>

          <div class="hero-meta">
            <span>📍 Lima, Perú (Remoto Global)</span>
            <span>🌐 ES · EN · FR · PT</span>
            <span>⚡ 100/100 Google Lighthouse</span>
          </div>
        </div>

        <aside class="hero-card" aria-label="Síntesis de formación multidisciplinaria">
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
  padding: 4rem 0 5rem;
  border-bottom: 1px solid var(--border-subtle);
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
  padding: 0.42rem 0.95rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
  font-size: 0.84rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}
.intent-pill:hover {
  border-color: var(--accent-tech);
  color: var(--text-primary);
}
.intent-pill.active {
  background: var(--text-primary);
  color: var(--bg-primary);
  border-color: var(--text-primary);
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
  background: var(--bg-surface);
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
@media (max-width: 880px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
}
</style>
