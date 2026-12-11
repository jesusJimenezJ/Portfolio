<script setup>
import { inject } from 'vue'
import TrajectorySection from '../components/TrajectorySection.vue'
const state = inject('portfolioState')
</script>

<template>
  <TrajectorySection :lang="state.lang.value" />
</template>