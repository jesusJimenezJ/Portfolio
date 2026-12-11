<script setup>
import { ref, computed, onMounted } from 'vue'
import { I18N } from './data/i18nData.js'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import TrajectorySection from './components/TrajectorySection.vue'
import ProjectReelShowcase from './components/ProjectReelShowcase.vue'
import ServicesMatrix from './components/ServicesMatrix.vue'
import SmartContact from './components/SmartContact.vue'
import FooterSection from './components/FooterSection.vue'

const theme = ref('light')
const lang = ref('es')
const activeMode = ref('all')
const preselectedBooking = ref(null)

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme.value)
  }
}

function changeLang(newLang) {
  lang.value = newLang
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('lang', newLang)
    try { localStorage.setItem('portfolio_lang', newLang) } catch {}
  }
}

const recommendedAxis = computed(() => {
  const found = I18N[lang.value].modes.find(m => m.id === activeMode.value)
  return found ? found.recommendedAxis : 'tech'
})

function handleBookService(payload) {
  preselectedBooking.value = payload
  if (typeof document !== 'undefined') {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  try {
    const saved = localStorage.getItem('portfolio_lang')
    if (saved && I18N[saved]) changeLang(saved)
  } catch {}

  if (typeof IntersectionObserver === 'undefined') return
  const sections = document.querySelectorAll('main > section:not(:first-child)')
  sections.forEach(sec => sec.classList.add('reveal-up'))

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.08 }
  )
  sections.forEach(sec => observer.observe(sec))
})
</script>

<template>
  <NavBar :theme="theme" :lang="lang" @toggle-theme="toggleTheme" @change-lang="changeLang" />
  <main>
    <HeroSection :active-mode="activeMode" :lang="lang" @select-mode="activeMode = $event" />
    <TrajectorySection :lang="lang" />
    <ProjectReelShowcase :lang="lang" />
    <ServicesMatrix :preferred-axis="recommendedAxis" :lang="lang" @book-service="handleBookService" />
    <SmartContact :preselected="preselectedBooking" :lang="lang" />
  </main>
  <FooterSection :lang="lang" />
</template>