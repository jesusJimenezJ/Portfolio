<script setup>
import { ref, computed } from 'vue'
import { PROFILE_MODES } from './data/portfolioData.js'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import TrajectorySection from './components/TrajectorySection.vue'
import ProjectReelShowcase from './components/ProjectReelShowcase.vue'
import ServicesMatrix from './components/ServicesMatrix.vue'
import SmartContact from './components/SmartContact.vue'
import FooterSection from './components/FooterSection.vue'

const theme = ref('light')
const activeMode = ref('all')
const preselectedBooking = ref(null)

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme.value)
  }
}

const recommendedAxis = computed(() => {
  const found = PROFILE_MODES.find(m => m.id === activeMode.value)
  return found ? found.recommendedAxis : 'tech'
})

function handleBookService(payload) {
  preselectedBooking.value = payload
  if (typeof document !== 'undefined') {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <NavBar :theme="theme" @toggle-theme="toggleTheme" />
  <main>
    <HeroSection :active-mode="activeMode" @select-mode="activeMode = $event" />
    <TrajectorySection />
    <ProjectReelShowcase />
    <ServicesMatrix :preferred-axis="recommendedAxis" @book-service="handleBookService" />
    <SmartContact :preselected="preselectedBooking" />
  </main>
  <FooterSection />
</template>
