<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { PROJECTS_I18N } from '../data/portfolioData.js'
import { GALLERY_PHOTOS } from '../data/galleryData.js'
import { I18N } from '../data/i18nData.js'

const props = defineProps({
  lang: { type: String, required: true }
})

const activeIndex = ref(0)
const isPlaying = ref(true)
const progress = ref(0)
let rafId = null
let lastTimestamp = null

const projectsList = computed(() => PROJECTS_I18N[props.lang] || PROJECTS_I18N.es)
const currentProject = computed(() => projectsList.value[activeIndex.value])

function selectScene(index) {
  activeIndex.value = index
  progress.value = 0
  lastTimestamp = performance.now()
}

function togglePlay() {
  isPlaying.value = !isPlaying.value
  if (isPlaying.value) lastTimestamp = performance.now()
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
      activeIndex.value = (activeIndex.value + 1) % projectsList.value.length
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
      <span class="section-eyebrow">{{ I18N[lang].reel.eyebrow }}</span>
      <h2 class="section-title">{{ I18N[lang].reel.title }}</h2>
      <p class="section-lead">{{ I18N[lang].reel.lead }}</p>

      <div class="reel-shell">
        <div class="reel-controls">
          <div class="scene-tabs" role="tablist" :aria-label="I18N[lang].reel.title">
            <button
              v-for="(proj, idx) in projectsList"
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

          <button type="button" class="play-toggle" @click="togglePlay">
            {{ isPlaying ? I18N[lang].reel.pause : I18N[lang].reel.play }}
          </button>
        </div>

        <div class="reel-stage">
          <Transition name="scene-fade" mode="out-in">
            <div :key="currentProject.id + lang" class="scene-grid">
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
                  <a v-if="currentProject.isInstagram" :href="currentProject.liveUrl" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                    {{ I18N[lang].reel.instaBtn }}
                  </a>
                  <a v-else-if="currentProject.repoOnly" :href="currentProject.repoUrl" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                    {{ I18N[lang].reel.repoBtn }} ↗
                  </a>
                  <template v-else>
                    <a :href="currentProject.liveUrl" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                      {{ I18N[lang].reel.liveBtn }}
                    </a>
                    <a :href="currentProject.repoUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                      {{ I18N[lang].reel.repoBtn }}
                    </a>
                  </template>
                </div>
              </div>

              <div class="browser-mockup" :style="{ '--scene-accent': currentProject.themeColor }">
                <div class="browser-bar">
                  <span class="dots"><i></i><i></i><i></i></span>
                  <span class="url-bar">{{ currentProject.liveUrl.replace('https://', '') }}</span>
                </div>
                <div class="browser-canvas">
                  <div class="mock-hero-banner">
                    <span class="mock-pill">{{ currentProject.isInstagram ? "Instagram Visual Archive · @elisee.centro" : "Vue 3 + Vite · 100/100 Lighthouse" }}</span>
                    <div class="mock-title">{{ currentProject.title }}</div>
                    <div class="mock-sub">{{ currentProject.category }}</div>
                  </div>
                  <div v-if="currentProject.isInstagram && GALLERY_PHOTOS.length" class="mock-photo-strip">
                    <img
                      v-for="p in GALLERY_PHOTOS.slice(0, 4)"
                      :key="p.src"
                      :src="p.src"
                      :alt="p.alt"
                      loading="lazy"
                    />
                  </div>
                  <div v-else class="mock-cards">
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