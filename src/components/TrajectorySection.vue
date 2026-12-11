<script setup>
import { ref, computed } from 'vue'
import { TRAJECTORY_ITEMS, ACADEMIC_DEGREES, CISCO_BADGES } from '../data/portfolioData.js'

const selectedDomain = ref('all')

const filteredTimeline = computed(() => {
  if (selectedDomain.value === 'all') return TRAJECTORY_ITEMS
  return TRAJECTORY_ITEMS.filter(item => item.domain === selectedDomain.value)
})

const filteredDegrees = computed(() => {
  if (selectedDomain.value === 'all') return ACADEMIC_DEGREES
  return ACADEMIC_DEGREES.filter(deg => deg.area === selectedDomain.value)
})
</script>

<template>
  <section id="trayectoria" class="section">
    <div class="container">
      <span class="section-eyebrow">Formación & Trayectoria</span>
      <h2 class="section-title">Formación interdisciplinaria y experiencia comprobada</h2>
      <p class="section-lead">
        Filtra por área para explorar mi recorrido académico (UNMSM, UPCH, Escuela ISIL, Instituto San Pablo) y experiencia profesional en proyectos sociales, tecnología y salud.
      </p>

      <div class="filter-bar" role="tablist" aria-label="Filtrar formación y experiencia">
        <button :class="{ active: selectedDomain === 'all' }" @click="selectedDomain = 'all'">Vista Completa</button>
        <button :class="{ active: selectedDomain === 'tech' }" @click="selectedDomain = 'tech'">Software & Datos</button>
        <button :class="{ active: selectedDomain === 'mind' }" @click="selectedDomain = 'mind'">Psicología, Neuro & Social</button>
        <button :class="{ active: selectedDomain === 'health' }" @click="selectedDomain = 'health'">Fisioterapia & Masoterapia</button>
      </div>

      <div class="trajectory-layout">
        <div class="timeline">
          <article v-for="item in filteredTimeline" :key="item.id" class="timeline-item">
            <span class="period">{{ item.period }}</span>
            <h3>{{ item.role }}</h3>
            <p class="org">{{ item.organization }}</p>
            <p class="summary">{{ item.summary }}</p>
          </article>
        </div>

        <aside class="credentials-box">
          <h3>Formación Académica ({{ filteredDegrees.length }})</h3>
          <ul class="degrees-list">
            <li v-for="deg in filteredDegrees" :key="deg.title + deg.institution">
              <strong>{{ deg.title }}</strong>
              <span class="inst">{{ deg.institution }}</span>
              <p class="deg-detail">{{ deg.detail }}</p>
            </li>
          </ul>

          <h3 class="cisco-heading">Certificaciones Cisco (9)</h3>
          <div class="badges-wrap">
            <span v-for="badge in CISCO_BADGES" :key="badge" class="cisco-badge">
              ✓ {{ badge }}
            </span>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2.25rem;
}
.filter-bar button {
  padding: 0.45rem 1rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
}
.filter-bar button.active {
  background: var(--accent-tech);
  color: #FFFFFF;
  border-color: var(--accent-tech);
}
.trajectory-layout {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 3rem;
}
.timeline {
  border-left: 2px solid var(--border-subtle);
  padding-left: 1.5rem;
  display: grid;
  gap: 1.85rem;
  height: fit-content;
}
.timeline-item {
  position: relative;
}
.timeline-item::before {
  content: '';
  position: absolute;
  left: -1.85rem;
  top: 0.35rem;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent-tech);
}
.period {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent-mind);
  font-weight: 600;
}
.timeline-item h3 {
  font-size: 1.08rem;
  margin: 0.15rem 0;
}
.org {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 0.4rem;
}
.summary {
  font-size: 0.92rem;
  color: var(--text-secondary);
}
.credentials-box {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.75rem;
  height: fit-content;
}
.credentials-box h3 {
  font-size: 1.05rem;
  margin-bottom: 1rem;
}
.degrees-list {
  list-style: none;
  display: grid;
  gap: 0.85rem;
  margin-bottom: 1.75rem;
}
.degrees-list li {
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--border-subtle);
}
.degrees-list strong {
  display: block;
  font-size: 0.9rem;
  line-height: 1.35;
}
.degrees-list .inst {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.77rem;
  color: var(--accent-tech);
  margin: 0.2rem 0;
}
.deg-detail {
  font-size: 0.8rem;
  color: var(--text-secondary);
}
.cisco-heading {
  margin-top: 0.5rem;
}
.badges-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.cisco-badge {
  font-size: 0.75rem;
  font-family: var(--font-mono);
  background: var(--bg-subtle);
  padding: 0.3rem 0.65rem;
  border-radius: 6px;
  color: var(--text-primary);
}
@media (max-width: 860px) {
  .trajectory-layout {
    grid-template-columns: 1fr;
  }
}
</style>
