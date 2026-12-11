<script setup>
import { inject } from 'vue'
import SmartContact from '../components/SmartContact.vue'
const state = inject('portfolioState')
</script>

<template>
  <SmartContact
    :preselected="state.preselectedBooking.value"
    :lang="state.lang.value"
  />
</template>