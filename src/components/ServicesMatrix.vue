<script setup>
import { ref, computed, watch } from 'vue'
import { SERVICES_AXES } from '../data/portfolioData.js'

const props = defineProps({
  preferredAxis: { type: String, default: 'tech' }
})
const emit = defineEmits(['book-service'])

const activeAxisId = ref(props.preferredAxis)
const selectedService = ref(null)

watch(() => props.preferredAxis, (newVal) => {
  if (newVal) activeAxisId.value = newVal
})

const currentAxis = computed(() =>
  SERVICES_AXES.find(a => a.id === activeAxisId.value) || SERVICES_AXES[0]
)

function handleQuote(service) {
  selectedService.value = null
  emit('book-service', { axis: currentAxis.value.title, service: service.name })
}

function handleCardMove(e) {
  const card = e.currentTarget
  const rect = card.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const rotateY = ((x / rect.width) - 0.5) * 7
  const rotateX = ((y / rect.height) - 0.5) * -7
  card.style.setProperty('--mouse-x', `${x}px`)
  card.style.setProperty('--mouse-y', `${y}px`)
  card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
}

function handleCardLeave(e) {
  const card = e.currentTarget
  card.style.transform = ''
}
</script>

<template>
  <section id="servicios" class="section">
    <div class="container">
      <span class="section-eyebrow">Arquitectura de Servicios</span>
      <h2 class="section-title">Cuatro ejes especializados, un mismo estándar de rigor</h2>
      <p class="section-lead">
        Navega por cada eje para revisar los servicios disponibles, entregables y modalidades de atención presencial o virtual.
      </p>

      <div class="axes-tabs" role="tablist" aria-label="Ejes de servicios profesionales">
        <button
          v-for="axis in SERVICES_AXES"
          :key="axis.id"
          role="tab"
          :aria-selected="activeAxisId === axis.id"
          class="axis-tab"
          :class="{ active: activeAxisId === axis.id }"
          @click="activeAxisId = axis.id"
        >
          <span class="axis-num">{{ axis.number }}</span>
          <span class="axis-name">{{ axis.shortTitle }}</span>
        </button>
      </div>

      <Transition name="axis-fade" mode="out-in">
        <div :key="currentAxis.id">
          <div class="axis-banner">
            <h3>{{ currentAxis.title }}</h3>
            <p>{{ currentAxis.description }}</p>
          </div>

          <div class="services-grid">
            <article
              v-for="srv in currentAxis.services"
              :key="srv.id"
              class="service-card interactive-tilt"
              @mousemove="handleCardMove"
              @mouseleave="handleCardLeave"
            >
              <div>
                <h4>{{ srv.name }}</h4>
                <p class="tagline">{{ srv.tagline }}</p>
                <ul class="deliverables">
                  <li v-for="item in srv.deliverables" :key="item">{{ item }}</li>
                </ul>
              </div>

              <div class="card-footer">
                <span class="ideal-for"><strong>Ideal para:</strong> {{ srv.idealFor }}</span>
                <div class="card-actions">
                  <button type="button" class="btn btn-outline btn-sm" @click="selectedService = srv">
                    Ver detalle
                  </button>
                  <button type="button" class="btn btn-primary btn-sm" @click="handleQuote(srv)">
                    Agendar / Cotizar
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </Transition>

      <Transition name="modal-pop">
        <div v-if="selectedService" class="modal-backdrop" @click.self="selectedService = null" role="dialog" aria-modal="true">
          <div class="modal-card">
            <div class="modal-top">
              <span class="section-eyebrow">{{ currentAxis.title }}</span>
              <button type="button" class="close-btn" @click="selectedService = null" aria-label="Cerrar">✕</button>
            </div>
            <h3>{{ selectedService.name }}</h3>
            <p class="modal-sub">{{ selectedService.tagline }}</p>
            <h4>Qué incluye este servicio:</h4>
            <ul class="deliverables">
              <li v-for="item in selectedService.deliverables" :key="item">{{ item }}</li>
            </ul>
            <p class="modal-ideal"><strong>Dirigido a:</strong> {{ selectedService.idealFor }}</p>
            <button type="button" class="btn btn-primary" @click="handleQuote(selectedService)">
              Solicitar este servicio ahora →
            </button>
          </div>
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.axes-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
  margin-bottom: 2rem;
}
.axis-tab {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
  padding: 1rem 1.15rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-secondary);
  cursor: pointer;
  text-align: left;
  transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
}
.axis-tab:hover {
  transform: translateY(-2px);
  border-color: var(--accent-tech);
}
.axis-tab.active {
  border-color: var(--accent-tech);
  background: var(--accent-tech-soft);
  color: var(--text-primary);
}
.axis-num {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent-tech);
  font-weight: 700;
}
.axis-name {
  font-weight: 700;
  font-size: 0.95rem;
}
.axis-banner {
  margin-bottom: 1.75rem;
}
.axis-banner h3 {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
}
.axis-banner p {
  color: var(--text-secondary);
}
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
  gap: 1.5rem;
}
.service-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
  box-shadow: var(--shadow-sm);
}
.service-card:hover {
  border-color: var(--accent-tech);
  box-shadow: var(--shadow-md);
}
.service-card h4 {
  font-size: 1.15rem;
  margin-bottom: 0.4rem;
}
.tagline {
  font-size: 0.9rem;
  color: var(--accent-mind);
  font-weight: 500;
  margin-bottom: 1rem;
}
.deliverables {
  padding-left: 1.15rem;
  color: var(--text-secondary);
  font-size: 0.9rem;
  display: grid;
  gap: 0.45rem;
}
.card-footer {
  border-top: 1px solid var(--border-subtle);
  padding-top: 1rem;
  display: grid;
  gap: 0.9rem;
}
.ideal-for {
  font-size: 0.82rem;
  color: var(--text-secondary);
}
.card-actions {
  display: flex;
  gap: 0.6rem;
}
.btn-sm {
  padding: 0.55rem 0.95rem;
  font-size: 0.84rem;
  flex: 1;
}
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(4px);
  display: grid;
  place-items: center;
  padding: 1rem;
  z-index: 100;
}
.modal-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  max-width: 540px;
  width: 100%;
  padding: 2rem;
  box-shadow: var(--shadow-md);
}
.modal-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.close-btn {
  background: none;
  border: none;
  font-size: 1.2rem;
  color: var(--text-secondary);
  cursor: pointer;
}
.modal-card h3 {
  font-family: var(--font-serif);
  font-size: 1.6rem;
  margin-bottom: 0.5rem;
}
.modal-sub {
  color: var(--text-secondary);
  margin-bottom: 1.25rem;
}
.modal-card h4 {
  font-size: 0.95rem;
  margin-bottom: 0.5rem;
}
.modal-ideal {
  margin: 1.25rem 0 1.5rem;
  font-size: 0.88rem;
  color: var(--text-secondary);
}
.axis-fade-enter-active,
.axis-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}
.axis-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.axis-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
.modal-pop-enter-active,
.modal-pop-leave-active {
  transition: opacity 0.2s ease;
}
.modal-pop-enter-from,
.modal-pop-leave-to {
  opacity: 0;
}
@media (max-width: 820px) {
  .axes-tabs {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
