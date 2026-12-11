<script setup>
import { ref, computed } from 'vue'
import { TRAJECTORY_I18N, ACADEMIC_DEGREES_I18N, CISCO_BADGES } from '../data/portfolioData.js'
import { I18N } from '../data/i18nData.js'

const props = defineProps({
  lang: { type: String, required: true }
})

const selectedDomain = ref('all')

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
          <article v-for="item in filteredTimeline" :key="item.id" class="timeline-item">
            <span class="period">{{ item.period }}</span>
            <h3>{{ item.role }}</h3>
            <p class="org">{{ item.organization }}</p>
            <p class="summary">{{ item.summary }}</p>
          </article>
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
    </div>
  </section>
</template>