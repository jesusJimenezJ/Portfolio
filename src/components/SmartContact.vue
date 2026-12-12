<script setup>
import { ref, computed, watch } from 'vue'
import { SERVICES_I18N } from '../data/portfolioData.js'
import { I18N } from '../data/i18nData.js'

const props = defineProps({
  preselected: { type: Object, default: null },
  lang: { type: String, required: true }
})

const WHATSAPP_NUMBER = '51944993572'
const CONTACT_EMAIL = 'jesus.sp.jimenez@gmail.com'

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
const emailSending = ref(false)
const emailSent = ref(false)
const emailError = ref(false)

async function sendDirectEmail() {
  emailSending.value = true
  emailSent.value = false
  emailError.value = false
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: 'TU_CLAVE_UUID_REAL',
        subject: `Portafolio - ${selectedServiceName.value}`,
        from_name: 'Portafolio - 