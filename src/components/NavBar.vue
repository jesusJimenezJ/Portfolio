<script setup>
import { LANGUAGES, I18N } from '../data/i18nData.js'

const props = defineProps({
  theme: { type: String, required: true },
  lang: { type: String, required: true }
})
defineEmits(['toggle-theme', 'change-lang'])
</script>

<template>
  <header class="navbar">
    <div class="container nav-inner">
      <a href="#" class="brand" aria-label="Inicio - Jesús Jiménez">
        <span class="brand-mark">JJ</span>
        <span class="brand-name">Jesús Jiménez</span>
      </a>

      <nav class="nav-links" aria-label="Navegación principal">
        <a href="#trayectoria">{{ I18N[lang].nav.trajectory }}</a>
        <a href="#proyectos">{{ I18N[lang].nav.projects }}</a>
        <a href="#servicios">{{ I18N[lang].nav.services }}</a>
        <a href="#contacto" class="nav-cta">{{ I18N[lang].nav.cta }}</a>
      </nav>

      <div class="nav-controls">
        <div class="lang-switcher" role="group" aria-label="Seleccionar idioma">
          <button
            v-for="item in LANGUAGES"
            :key="item.code"
            type="button"
            class="lang-btn"
            :class="{ active: lang === item.code }"
            :title="item.name"
            :aria-label="item.name"
            :aria-pressed="lang === item.code"
            @click="$emit('change-lang', item.code)"
          >
            {{ item.label }}
          </button>
        </div>

        <button
          type="button"
          class="theme-btn"
          @click="$emit('toggle-theme')"
          :aria-label="theme === 'light' ? I18N[lang].nav.themeDark : I18N[lang].nav.themeLight"
        >
          <span v-if="theme === 'light'">☾</span>
          <span v-else>☀</span>
        </button>
      </div>
    </div>
  </header>
</template>