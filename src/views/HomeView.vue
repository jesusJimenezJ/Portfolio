<script setup>
import { inject } from 'vue'
import HeroSection from '../components/HeroSection.vue'
import TrajectorySection from '../components/TrajectorySection.vue'
import ProjectReelShowcase from '../components/ProjectReelShowcase.vue'
import ServicesMatrix from '../components/ServicesMatrix.vue'
import SmartContact from '../components/SmartContact.vue'

const state = inject('portfolioState')
</script>

<template>
  <div>
    <HeroSection
      :active-mode="state.activeMode.value"
      :lang="state.lang.value"
      @select-mode="state.activeMode.value = $event"
    />
    <TrajectorySection :lang="state.lang.value" />
    <ProjectReelShowcase :lang="state.lang.value" />
    <ServicesMatrix
      :preferred-axis="state.recommendedAxis.value"
      :lang="state.lang.value"
      @book-service="state.handleBookService"
    />
    <SmartContact
      :preselected="state.preselectedBooking.value"
      :lang="state.lang.value"
    />
  </div>
</template>