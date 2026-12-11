<script setup>
import { inject } from 'vue'
import ServicesMatrix from '../components/ServicesMatrix.vue'
const state = inject('portfolioState')
</script>

<template>
  <ServicesMatrix
    :preferred-axis="state.recommendedAxis.value"
    :lang="state.lang.value"
    @book-service="state.handleBookService"
  />
</template>