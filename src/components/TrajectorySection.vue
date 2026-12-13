<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { TRAJECTORY_I18N, ACADEMIC_DEGREES_I18N, CISCO_BADGES } from '../data/portfolioData.js'
import { I18N } from '../data/i18nData.js'
import { GALLERY_PHOTOS } from '../data/galleryData.js'

const props = defineProps({
  lang: { type: String, required: true }
})

const selectedDomain = ref('all')
const currentSlide = ref(0)
const isAutoPlaying = ref(true)
const lightboxPhoto = ref(null)
const stripRef = ref(null)
let autoTimer = null

const filteredTrajectory = computed(() => {
  const list = TRAJECTORY_I18N[props.lang]
  if (selectedDomain.value === 'all') return list
  return list.filter(item => item.domain === selectedDomain.value)
})

const filteredDegrees = computed(() => {
  const list = ACADEMIC_DEGREES_I18N[props.lang]
  if (selectedDomain.value === 'all') return list
  return list.filter(item => item.domain === selectedDomain.value)
})

const currentPhoto = computed(() => GALLERY_PHOTOS[currentSlide.value] || null)

function scrollThumbIntoView(idx) {
  const el = stripRef.value?.children?.[idx]
  if (el && el.scrollIntoView) {
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }
}

function goToSlide(idx) {
  if (!GALLERY_PHOTOS.length) return
  currentSlide.value = (idx + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
  scrollThumbIntoView(currentSlide.value)
}

function prevSlide() {
  goToSlide(currentSlide.value - 1)
}

function nextSlide() {
  goToSlide(currentSlide.value + 1)
}

function startAutoPlay() {
  stopAutoPlay()
  if (!isAutoPlaying.value || selectedDomain.value !== 'visual') return
  autoTimer = setInterval(() => {
    if (!lightboxPhoto.value) nextSlide()
  }, 5500)
}

function stopAutoPlay() {
  if (autoTimer) {
    clearInterval(autoTimer)
    autoTimer = null
  }
}

watch([selectedDomain, isAutoPlaying], () => {
  if (selectedDomain.value === 'visual' && isAutoPlaying.value) {
    startAutoPlay()
  } else {
    stopAutoPlay()
  }
})

function onKeydown(e) {
  if (selectedDomain.value !== 'visual') return
  if (e.key === 'ArrowLeft') prevSlide()
  if (e.key === 'ArrowRight') nextSlide()
  if (e.key === 'Escape' && lightboxPhoto.value) lightboxPhoto.value = null
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  stopAutoPlay()
  window.removeEventListener('keydown', onKeydown)
})
const CINEMA_I18N = {
  es: {
    tag: 'ELISEE CENTRO · ARCHIVO VISUAL',
    caption: 'Fotografía Documental & Retrato — Cuadro',
    ofWord: 'de',
    fullscreen: 'Pantalla Completa',
    prev: 'Anterior',
    next: 'Siguiente',
    pause: 'Pausar presentación',
    play: 'Reproducir presentación',
    viewPhoto: 'Ver fotografía'
  },
  en: {
    tag: 'ELISEE CENTRO · VISUAL ARCHIVE',
    caption: 'Documentary Photography & Portrait — Frame',
    ofWord: 'of',
    fullscreen: 'Full Screen',
    prev: 'Previous',
    next: 'Next',
    pause: 'Pause slideshow',
    play: 'Play slideshow',
    viewPhoto: 'View photo'
  },
  fr: {
    tag: 'ELISEE CENTRO · ARCHIVE VISUELLE',
    caption: 'Photographie Documentaire & Portrait — Cadre',
    ofWord: 'sur',
    fullscreen: 'Plein Écran',
    prev: 'Précédent',
    next: 'Suivant',
    pause: 'Mettre en pause',
    play: 'Lancer le diaporama',
    viewPhoto: 'Voir la photo'
  },
  pt: {
    tag: 'ELISEE CENTRO · ARQUIVO VISUAL',
    caption: 'Fotografia Documental & Retrato — Quadro',
    ofWord: 'de',
    fullscreen: 'Tela Cheia',
    prev: 'Anterior',
    next: 'Próximo',
    pause: 'Pausar apresentação',
    play: 'Reproduzir apresentação',
    viewPhoto: 'Ver fotografia'
  },
  it: {
    tag: 'ELISEE CENTRO · ARCHIVIO VISIVO',
    caption: 'Fotografia Documentaria & Ritratto — Fotogramma',
    ofWord: 'di',
    fullscreen: 'Schermo Intero',
    prev: 'Precedente',
    next: 'Successivo',
    pause: 'Metti in pausa',
    play: 'Avvia presentazione',
    viewPhoto: 'Vedi fotografia'
  }
}
const cinemaText = computed(() => CINEMA_I18N[props.lang] || CINEMA_I18N.es)
</script>

<template>
  <section id="trayectoria" class="section">
    <div class="container">
      <div class="section-header">
        <span class="eyebrow">{{ I18N[lang].trajectory.eyebrow }}</span>
        <h2>{{ I18N[lang].trajectory.title }}</h2>
        <p class="section-lead">{{ I18N[lang].trajectory.lead }}</p>
      </div>

      <div class="filter-bar">
        <button :class="{ active: selectedDomain === 'all' }" @click="selectedDomain = 'all'">{{ I18N[lang].trajectory.filters.all }}</button>
        <button :class="{ active: selectedDomain === 'tech' }" @click="selectedDomain = 'tech'">{{ I18N[lang].trajectory.filters.tech }}</button>
        <button :class="{ active: selectedDomain === 'mind' }" @click="selectedDomain = 'mind'">{{ I18N[lang].trajectory.filters.mind }}</button>
        <button :class="{ active: selectedDomain === 'social' }" @click="selectedDomain = 'social'">{{ I18N[lang].trajectory.filters.social }}</button>
        <button :class="{ active: selectedDomain === 'health' }" @click="selectedDomain = 'health'">{{ I18N[lang].trajectory.filters.health }}</button>
        <button :class="{ active: selectedDomain === 'visual' }" @click="selectedDomain = 'visual'">{{ I18N[lang].trajectory.filters.visual }}</button>
      </div>

      <!-- Vista Cinematográfica Full-Width para Fotografía & Filmografía -->
      <div v-if="selectedDomain === 'visual'" class="cinema-showcase-wrapper">
        <article v-for="item in filteredTrajectory" :key="item.id" class="cinema-role-strip">
          <div>
            <span class="timeline-period">{{ item.period }}</span>
            <h3>{{ item.role }}</h3>
            <p class="timeline-org">{{ item.organization }}</p>
          </div>
          <p class="timeline-desc">{{ item.summary }}</p>
        </article>

        <div
          v-if="currentPhoto"
          class="cinema-player"
          @mouseenter="stopAutoPlay"
          @mouseleave="startAutoPlay"
        >
          <!-- Escenario Principal estilo Apple TV / Max -->
          <div class="cinema-stage">
            <!-- Fondo Ambiental Desenfocado -->
            <Transition name="cinema-fade">
              <img
                :key="'bg-' + currentPhoto.src"
                :src="currentPhoto.src"
                alt=""
                aria-hidden="true"
                class="cinema-ambient-bg"
              />
            </Transition>
            <div class="cinema-vignette"></div>

            <!-- Fotografía Principal en Alta Nitidez -->
            <Transition name="cinema-zoom" mode="out-in">
              <div
                :key="currentPhoto.src"
                class="cinema-frame"
                @click="lightboxPhoto = currentPhoto"
              >
                <img
                  :src="currentPhoto.src"
                  :alt="currentPhoto.alt"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Transition>

            <!-- Flechas Flotantes Glassmorphism -->
            <button type="button" class="cinema-arrow prev" @click.stop="prevSlide" :aria-label="cinemaText.prev">
              ‹
            </button>
            <button type="button" class="cinema-arrow next" @click.stop="nextSlide" :aria-label="cinemaText.next">
              ›
            </button>

            <!-- Barra Inferior Editorial sobre Degradado -->
            <div class="cinema-hud">
              <div class="cinema-meta">
                <span class="cinema-tag">{{ cinemaText.tag }}</span>
                <h4 class="cinema-caption">{{ cinemaText.caption }} {{ String(currentSlide + 1).padStart(2, '0') }}</h4>
                <p class="cinema-submeta">{{ currentSlide + 1 }} {{ cinemaText.ofWord }} {{ GALLERY_PHOTOS.length }} · @elisee.centro</p>
              </div>

              <div class="cinema-actions">
                <button
                  type="button"
                  class="cinema-glass-btn"
                  @click.stop="isAutoPlaying = !isAutoPlaying"
                  :aria-label="isAutoPlaying ? cinemaText.pause : cinemaText.play"
                >
                  {{ isAutoPlaying ? '❚❚' : '▶' }}
                </button>
                <button
                  type="button"
                  class="cinema-glass-btn primary"
                  @click.stop="lightboxPhoto = currentPhoto"
                >
                  ⤢ {{ cinemaText.fullscreen }}
                </button>
                <a
                  href="https://www.instagram.com/elisee.centro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="cinema-glass-btn"
                  @click.stop
                >
                  Instagram ↗
                </a>
              </div>
            </div>
          </div>

          <!-- Riel de Episodios / Miniaturas estilo Streaming -->
          <div class="cinema-rail-wrap">
            <div ref="stripRef" class="cinema-rail">
              <button
                v-for="(photo, idx) in GALLERY_PHOTOS"
                :key="photo.src"
                type="button"
                class="cinema-poster"
                :class="{ active: idx === currentSlide }"
                @click="goToSlide(idx)"
                :aria-label="cinemaText.viewPhoto + ' ' + (idx + 1)"
              >
                <img :src="photo.src" :alt="photo.alt" loading="lazy" />
                <span class="poster-index">{{ String(idx + 1).padStart(2, '0') }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Vista Estándar para los demás dominios -->
      <div v-else class="trajectory-grid">
        <div class="timeline">
          <article v-for="item in filteredTrajectory" :key="item.id" class="timeline-item">
            <span class="timeline-dot"></span>
            <span class="timeline-period">{{ item.period }}</span>
            <h3>{{ item.role }}</h3>
            <p class="timeline-org">{{ item.organization }}</p>
            <p class="timeline-desc">{{ item.summary }}</p>
          </article>
        </div>

        <aside class="credentials-box">
          <h3 v-if="filteredDegrees.length">{{ I18N[lang].trajectory.degreesTitle }} ({{ filteredDegrees.length }})</h3>
          <ul v-if="filteredDegrees.length" class="degree-list">
            <li v-for="deg in filteredDegrees" :key="deg.title">
              <strong>{{ deg.title }}</strong>
              <span>{{ deg.institution }}</span>
            </li>
          </ul>

          <div v-if="selectedDomain === 'all' || selectedDomain === 'tech'" class="cisco-block">
            <h4>{{ I18N[lang].trajectory.ciscoTitle }}</h4>
            <div class="cisco-tags">
              <span v-for="cert in CISCO_BADGES" :key="cert" class="cisco-pill">✓ {{ cert }}</span>
            </div>
          </div>
        </aside>
      </div>

      <!-- Visor Lightbox Cinematográfico -->
      <Transition name="modal-pop">
        <div v-if="lightboxPhoto" class="modal-backdrop cinema-lightbox-bg" @click.self="lightboxPhoto = null" role="dialog" aria-modal="true">
          <div class="lightbox-card cinema-lightbox-card">
            <button type="button" class="close-btn lightbox-close" @click="lightboxPhoto = null" aria-label="Cerrar">✕</button>
            <button type="button" class="cinema-arrow prev" @click.stop="prevSlide(); lightboxPhoto = GALLERY_PHOTOS[currentSlide]" :aria-label="cinemaText.prev">‹</button>
            <button type="button" class="cinema-arrow next" @click.stop="nextSlide(); lightboxPhoto = GALLERY_PHOTOS[currentSlide]" :aria-label="cinemaText.next">›</button>
            <img :src="lightboxPhoto.src" :alt="lightboxPhoto.alt" />
          </div>
        </div>
      </Transition>
    </div>
  </section>
</template>