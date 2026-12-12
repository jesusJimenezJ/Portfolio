<script setup>
import { I18N } from '../data/i18nData.js'
defineProps({ lang: { type: String, required: true } })
</script>

<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div>
        <strong>Jesús Alberto Jiménez Javeliano</strong>
        <p>{{ I18N[lang].footer.summary }}</p>
      </div>
      <div class="footer-links">
        <a href="https://github.com/jesusJimenezJ" target="_blank" rel="noopener noreferrer">GitHub (Personal)</a>`n        <a href="https://github.com/orquideawellness-hub" target="_blank" rel="noopener noreferrer">GitHub (Orquídea Hub)</a>
        <a href="https://jesusjimenezj.github.io/ccomunes-web-portal/" target="_blank" rel="noopener noreferrer">CCOMUNES</a>`n        <a href="https://www.instagram.com/elisee.centro/" target="_blank" rel="noopener noreferrer">Instagram (@elisee.centro)</a>
        <a href="./llms.txt">llms.txt</a>
      </div>
    </div>
  </footer>
</template>