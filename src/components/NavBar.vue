<script setup>
import { RouterLink } from 'vue-router'
import { LANGUAGES, I18N } from '../data/i18nData.js'

defineProps({
  theme: { type: String, required: true },
  lang: { type: String, required: true }
})
defineEmits(['toggle-theme', 'change-lang'])
</script>

<template>
  <header class="navbar">
    <div class="container nav-inner">
      <RouterLink to="/" class="brand" aria-label="Inicio - Jesús Jiménez">
        <span class="brand-mark">JJ</span>
        <span class="brand-name">Jesús Jiménez</span>
      </RouterLink>

      <nav class="nav-links" aria-label="Navegación principal">
        <RouterLink to="/trayectoria">{{ I18N[lang].nav.trajectory }}</RouterLink>
        <RouterLink to="/proyectos">{{ I18N[lang].nav.projects }}</RouterLink>
        <RouterLink to="/servicios">{{ I18N[lang].nav.services }}</RouterLink>
        <RouterLink to="/contacto" class="nav-cta">{{ I18N[lang].nav.cta }}</RouterLink>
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