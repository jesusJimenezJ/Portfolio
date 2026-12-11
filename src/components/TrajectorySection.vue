<script setup>
import { ref, computed } from 'vue'
import { TRAJECTORY_I18N, ACADEMIC_DEGREES_I18N, CISCO_BADGES } from '../data/portfolioData.js'
import { I18N } from '../data/i18nData.js'
import { GALLERY_PHOTOS } from '../data/galleryData.js'

const props = defineProps({
  lang: { type: String, required: true }
})

const selectedDomain = ref('all')
const currentSlide = ref(0)
const lightboxPhoto = ref(null)

function prevSlide() {
  if (!GALLERY_PHOTOS.length) return
  currentSlide.value = (currentSlide.value - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
}

function nextSlide() {
  if (!GALLERY_PHOTOS.length) return
  currentSlide.value = (currentSlide.value + 1) % GALLERY_PHOTOS.length
}

const filteredTimeline = computed(() => {
  const list = TRAJECTORY_I18N[props.lang] || TRAJECTORY_I18N.es
  if (selectedDomain.value === 'all') return list
  return list.filter(item => item.domain === selectedDomain.value)
})

const filteredDegrees = computed(() => {
  const list = ACADEMIC_DEGREES_I18N[props.lang] || ACADEMIC_DEGREES_I18N.es
  if (selectedDomain.value === 'all') return list
  return list.filter(deg => deg.area === selectedDomain.value)
})
</script>

<template>
  <section id="trayectoria" class="section">
    <div class="container">
      <span class="section-eyebrow">{{ I18N[lang].trajectory.eyebrow }}</span>
      <h2 class="section-title">{{ I18N[lang].trajectory.title }}</h2>
      <p class="section-lead">{{ I18N[lang].trajectory.lead }}</p>

      <div class="filter-bar" role="tablist" :aria-label="I18N[lang].trajectory.eyebrow">
        <button :class="{ active: selectedDomain === 'all' }" @click="selectedDomain = 'all'">{{ I18N[lang].trajectory.filters.all }}</button>
        <button :class="{ active: selectedDomain === 'tech' }" @click="selectedDomain = 'tech'">{{ I18N[lang].trajectory.filters.tech }}</button>
        <button :class="{ active: selectedDomain === 'mind' }" @click="selectedDomain = 'mind'">{{ I18N[lang].trajectory.filters.mind }}</button>
        <button :class="{ active: selectedDomain === 'social' }" @click="selectedDomain = 'social'">{{ I18N[lang].trajectory.filters.social }}</button>
        <button :class="{ active: selectedDomain === 'health' }" @click="selectedDomain = 'health'">{{ I18N[lang].trajectory.filters.health }}</button>
        <button :class="{ active: selectedDomain === 'visual' }" @click="selectedDomain = 'visual'">{{ I18N[lang].trajectory.filters.visual }}</button>
      </div>

      <div class="trajectory-layout">
                <div class="timeline">
          <article v-for="item in filteredTrajectory" :key="item.id" class="timeline-item">
            <span class="timeline-dot"></span>
            <span class="timeline-period">{{ item.period }}</span>
            <h3>{{ item.role }}</h3>
            <p class="timeline-org">{{ item.organization }}</p>
            <p class="timeline-desc">{{ item.summary }}</p>
          </article>

          <div v-if="selectedDomain === 'visual' && GALLERY_PHOTOS.length" class="traj-carousel-card">
            <div class="traj-carousel-header">
              <span class="traj-carousel-badge">📸 Archivo Visual · @elisee.centro ({{ currentSlide + 1 }} / {{ GALLERY_PHOTOS.length }})</span>
              <div class="traj-carousel-controls">
                <button type="button" class="carousel-nav-btn" @click="prevSlide" aria-label="Foto anterior">‹</button>
                <button type="button" class="carousel-nav-btn" @click="nextSlide" aria-label="Siguiente foto">›</button>
              </div>
            </div>

            <div class="traj-carousel-stage" @click="lightboxPhoto = GALLERY_PHOTOS[currentSlide]">
              <Transition name="hero-swap" mode="out-in">
                <img
                  :key="GALLERY_PHOTOS[currentSlide].src"
                  :src="GALLERY_PHOTOS[currentSlide].src"
                  :alt="GALLERY_PHOTOS[currentSlide].alt"
                  loading="lazy"
                  decoding="async"
                />
              </Transition>
              <span class="carousel-zoom-hint">🔍 Ampliar</span>
            </div>

            <div class="traj-carousel-thumbs">
              <button
                v-for="(photo, idx) in GALLERY_PHOTOS"
                :key="photo.src"
                type="button"
                class="carousel-dot-thumb"
                :class="{ active: idx === currentSlide }"
                @click="currentSlide = idx"
                :aria-label="'Ver fotografía ' + (idx + 1)"
              >
                <img :src="photo.src" :alt="photo.alt" loading="lazy" />
              </button>
            </div>
          </div>
        </div>
<aside class="credentials-box">
          <h3>{{ I18N[lang].trajectory.degreesTitle }} ({{ filteredDegrees.length }})</h3>
          <ul class="degrees-list">
            <li v-for="deg in filteredDegrees" :key="deg.title + deg.institution">
              <strong>{{ deg.title }}</strong>
              <span class="inst">{{ deg.institution }}</span>
              <p class="deg-detail">{{ deg.detail }}</p>
            </li>
          </ul>

          <h3 class="cisco-heading">{{ I18N[lang].trajectory.ciscoTitle }}</h3>
          <div class="badges-wrap">
            <span v-for="badge in CISCO_BADGES" :key="badge" class="cisco-badge">
              ✓ {{ badge }}
            </span>
          </div>
        </aside>
      </div>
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