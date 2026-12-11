<script setup>
import { ref, computed, watch } from 'vue'
import { SERVICES_I18N } from '../data/portfolioData.js'
import { GALLERY_PHOTOS } from '../data/galleryData.js'
import { I18N } from '../data/i18nData.js'

const props = defineProps({
  preferredAxis: { type: String, default: 'tech' },
  lang: { type: String, required: true }
})
const emit = defineEmits(['book-service'])

const activeAxisId = ref(props.preferredAxis)
const selectedService = ref(null)
const lightboxPhoto = ref(null)

watch(() => props.preferredAxis, (newVal) => {
  if (newVal) activeAxisId.value = newVal
})

const axesList = computed(() => SERVICES_I18N[props.lang] || SERVICES_I18N.es)
const currentAxis = computed(() =>
  axesList.value.find(a => a.id === activeAxisId.value) || axesList.value[0]
)

function handleQuote(service) {
  selectedService.value = null
  emit('book-service', { axis: currentAxis.value.title, serviceId: service.id, service: service.name })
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
  e.currentTarget.style.transform = ''
}
</script>

<template>
  <section id="servicios" class="section">
    <div class="container">
      <span class="section-eyebrow">{{ I18N[lang].services.eyebrow }}</span>
      <h2 class="section-title">{{ I18N[lang].services.title }}</h2>
      <p class="section-lead">{{ I18N[lang].services.lead }}</p>

      <div class="axes-tabs" role="tablist" :aria-label="I18N[lang].services.title">
        <button
          v-for="axis in axesList"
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
        <div :key="currentAxis.id + lang">
          <div class="axis-banner">
            <h3>{{ currentAxis.title }}</h3>
            <p>{{ currentAxis.description }}</p>
            <div v-if="currentAxis.id === 'visual' && GALLERY_PHOTOS.length" class="photo-gallery-block">
              <div class="photo-grid">
                <button
                  v-for="photo in GALLERY_PHOTOS"
                  :key="photo.src"
                  type="button"
                  class="photo-thumb"
                  @click="lightboxPhoto = photo"
                >
                  <img :src="photo.src" :alt="photo.alt" loading="lazy" decoding="async" />
                </button>
              </div>
              <div class="visual-showcase-bar">
                <span>📸 {{ I18N[lang].services.visualPortfolioLabel }} ({{ GALLERY_PHOTOS.length }})</span>
                <a href="https://www.instagram.com/elisee.centro/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                  {{ I18N[lang].services.visualPortfolioBtn }}
                </a>
              </div>
            </div>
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
                <span class="ideal-for"><strong>{{ I18N[lang].services.idealFor }}</strong> {{ srv.idealFor }}</span>
                <div class="card-actions">
                  <button type="button" class="btn btn-outline btn-sm" @click="selectedService = srv">
                    {{ I18N[lang].services.detailBtn }}
                  </button>
                  <button type="button" class="btn btn-primary btn-sm" @click="handleQuote(srv)">
                    {{ I18N[lang].services.quoteBtn }}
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
            <h4>{{ I18N[lang].services.modalIncludes }}</h4>
            <ul class="deliverables">
              <li v-for="item in selectedService.deliverables" :key="item">{{ item }}</li>
            </ul>
            <p class="modal-ideal"><strong>{{ I18N[lang].services.modalTarget }}</strong> {{ selectedService.idealFor }}</p>
            <button type="button" class="btn btn-primary" @click="handleQuote(selectedService)">
              {{ I18N[lang].services.modalCta }}
            </button>
          </div>
        </div>
      </Transition>
      <Transition name="modal-pop">
        <div v-if="lightboxPhoto" class="modal-backdrop" @click.self="lightboxPhoto = null" role="dialog" aria-modal="true">
          <div class="lightbox-card">
            <button type="button" class="close-btn lightbox-close" @click="lightboxPhoto = null" aria-label="Cerrar">✕</button>
            <img :src="lightboxPhoto.src" :alt="lightboxPhoto.alt" />
          </div>
        </div>
      </Transition>
    </div>
  </section>
</template>