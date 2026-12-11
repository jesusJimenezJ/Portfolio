<script setup>
import { inject } from 'vue'
import ProjectReelShowcase from '../components/ProjectReelShowcase.vue'
const state = inject('portfolioState')
</script>

<template>
  <ProjectReelShowcase :lang="state.lang.value" />
</template>