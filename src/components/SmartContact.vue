<script setup>
import { ref, computed, watch } from 'vue'
import { SERVICES_I18N } from '../data/portfolioData.js'
import { I18N } from '../data/i18nData.js'

const props = defineProps({
  preselected: { type: Object, default: null },
  lang: { type: String, required: true }
})

const WHATSAPP_NUMBER = '51999999999'
const CONTACT_EMAIL = 'jesus.jimenez@ejemplo.com'

const clientName = ref('')
const selectedServiceId = ref('dev-web')
const modalityIndex = ref(0)
const notes = ref('')

const allServices = computed(() => {
  const axes = SERVICES_I18N[props.lang] || SERVICES_I18N.es
  return axes.flatMap(axis => axis.services.map(s => ({ id: s.id, axis: axis.shortTitle, name: s.name })))
})

const selectedServiceName = computed(() => {
  const found = allServices.value.find(s => s.id === selectedServiceId.value)
  return found ? found.name : allServices.value[0]?.name || ''
})

const selectedModalityName = computed(() =>
  I18N[props.lang].contact.modalities[modalityIndex.value] || I18N[props.lang].contact.modalities[0]
)

watch(() => props.preselected, (val) => {
  if (val?.serviceId) selectedServiceId.value = val.serviceId
})

const generatedMessage = computed(() => {
  const c = I18N[props.lang].contact
  const greeting = clientName.value.trim() ? c.msgGreetingNamed(clientName.value.trim()) : c.msgGreetingAnon
  const notePart = notes.value.trim() ? c.msgContext(notes.value.trim()) : ''
  return `${greeting} ${c.msgBody(selectedServiceName.value, selectedModalityName.value)}${notePart}${c.msgClosing}`
})

const whatsappHref = computed(() =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(generatedMessage.value)}`
)

const mailtoHref = computed(() =>
  `mailto:jesus.sp.jimenez@gmail.com?subject=${encodeURIComponent(I18N[props.lang].contact.mailSubject(selectedServiceName.value))}&body=${encodeURIComponent(generatedMessage.value)}`
)
</script>

<template>
  <section id="contacto" class="section">
    <div class="container">
      <span class="section-eyebrow">{{ I18N[lang].contact.eyebrow }}</span>
      <h2 class="section-title">{{ I18N[lang].contact.title }}</h2>
      <p class="section-lead">{{ I18N[lang].contact.lead }}</p>

      <div class="contact-grid">
        <form class="contact-form" @submit.prevent>
          <div class="field">
            <label for="c-name">{{ I18N[lang].contact.nameLabel }}</label>
            <input id="c-name" v-model="clientName" type="text" :placeholder="I18N[lang].contact.namePlaceholder" />
          </div>

          <div class="field">
            <label for="c-service">{{ I18N[lang].contact.serviceLabel }}</label>
            <select id="c-service" v-model="selectedServiceId">
              <option v-for="srv in allServices" :key="srv.id" :value="srv.id">
                [{{ srv.axis }}] {{ srv.name }}
              </option>
            </select>
          </div>

          <div class="field">
            <label for="c-modality">{{ I18N[lang].contact.modalityLabel }}</label>
            <select id="c-modality" v-model="modalityIndex">
              <option v-for="(mod, idx) in I18N[lang].contact.modalities" :key="mod" :value="idx">
                {{ mod }}
              </option>
            </select>
          </div>

          <div class="field">
            <label for="c-notes">{{ I18N[lang].contact.notesLabel }}</label>
            <textarea id="c-notes" v-model="notes" rows="3" :placeholder="I18N[lang].contact.notesPlaceholder"></textarea>
          </div>
        </form>

        <div class="preview-box">
          <span class="preview-label">{{ I18N[lang].contact.previewLabel }}</span>
          <pre class="message-preview">{{ generatedMessage }}</pre>

          <div class="send-actions">
            <a :href="whatsappHref" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              {{ I18N[lang].contact.whatsappBtn }}
            </a>
            <a :href="mailtoHref" class="btn btn-outline">
              {{ I18N[lang].contact.emailBtn }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>