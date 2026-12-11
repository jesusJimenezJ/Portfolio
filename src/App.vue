<script setup>
import { ref, computed, provide, onMounted } from 'vue'
import { useRouter, RouterView } from 'vue-router'
import { I18N } from './data/i18nData.js'
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'

const router = useRouter()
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
  router.push('/contacto')
}

provide('portfolioState', {
  lang,
  activeMode,
  recommendedAxis,
  preselectedBooking,
  handleBookService
})

onMounted(() => {
  try {
    const saved = localStorage.getItem('portfolio_lang')
    if (saved && I18N[saved]) changeLang(saved)
  } catch {}
})
</script>

<template>
  <NavBar :theme="theme" :lang="lang" @toggle-theme="toggleTheme" @change-lang="changeLang" />
  <main>
    <RouterView v-slot="{ Component }">
      <Transition name="page-fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>
  <FooterSection :lang="lang" />
</template>