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
const WEB3FORMS_KEY = 'TU_UUID_REAL_AQUI'

const clientName = ref('')
const clientContact = ref('')
const selectedServiceId = ref('dev-web')
const modalityIndex = ref(0)
const notes = ref('')

const emailSending = ref(false)
const emailSent = ref(false)
const emailError = ref('')

const contactFieldCopy = computed(() => {
  const map = {
    es: {
      label: 'Tu correo o celular (para responderte)',
      placeholder: 'Ej. ana@correo.com / +51 987 654 321',
      prefix: '\nMedio de contacto: ',
      missing: 'Ingresa tu correo o celular',
      sent: '✓ Enviado a Jesús',
      fail: 'Error: verifica clave Web3Forms'
    },
    en: {
      label: 'Your email or phone (for reply)',
      placeholder: 'e.g. ana@email.com / +51 987 654 321',
      prefix: '\nContact info: ',
      missing: 'Enter your email or phone',
      sent: '✓ Sent to Jesús',
      fail: 'Error: check Web3Forms key'
    },
    fr: {
      label: 'Votre e-mail ou téléphone (pour vous répondre)',
      placeholder: 'Ex. ana@email.com / +51 987 654 321',
      prefix: '\nContact : ',
      missing: 'Indiquez votre e-mail ou téléphone',
      sent: '✓ Envoyé à Jesús',
      fail: 'Erreur : vérifiez la clé Web3Forms'
    },
    pt: {
      label: 'Seu e-mail ou celular (para resposta)',
      placeholder: 'Ex. ana@email.com / +51 987 654 321',
      prefix: '\nContato: ',
      missing: 'Informe seu e-mail ou celular',
      sent: '✓ Enviado para Jesús',
      fail: 'Erro: verifique a chave Web3Forms'
    }
  }
  return map[props.lang] || map.es
})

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
  const contactPart = clientContact.value.trim() ? `${contactFieldCopy.value.prefix}${clientContact.value.trim()}` : ''
  const notePart = notes.value.trim() ? c.msgContext(notes.value.trim()) : ''
  return `${greeting} ${c.msgBody(selectedServiceName.value, selectedModalityName.value)}${contactPart}${notePart}${c.msgClosing}`
})

const whatsappHref = computed(() =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(generatedMessage.value)}`
)

async function sendDirectEmail() {
  emailSent.value = false
  emailError.value = ''

  const contactVal = clientContact.value.trim()
  if (!contactVal) {
    emailError.value = contactFieldCopy.value.missing
    document.getElementById('c-contact')?.focus()
    return
  }

  if (!WEB3FORMS_KEY || WEB3FORMS_KEY.includes('PEGA_AQUI')) {
    emailError.value = contactFieldCopy.value.fail
    return
  }

  emailSending.value = true
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal)

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: I18N[props.lang].contact.mailSubject(selectedServiceName.value),
        from_name: clientName.value.trim() || 'Visitante Portafolio',
        replyto: isEmail ? contactVal : CONTACT_EMAIL,
        contacto_cliente: contactVal,
        message: generatedMessage.value
      })
    })
    const data = await res.json()
    if (data.success) {
      emailSent.value = true
      setTimeout(() => { emailSent.value = false }, 5000)
    } else {
      emailError.value = contactFieldCopy.value.fail
    }
  } catch {
    emailError.value = contactFieldCopy.value.fail
  } finally {
    emailSending.value = false
  }
}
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
            <label for="c-contact">{{ contactFieldCopy.label }}</label>
            <input id="c-contact" v-model="clientContact" type="text" :placeholder="contactFieldCopy.placeholder" />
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
            <button type="button" @click="sendDirectEmail" :disabled="emailSending" class="btn btn-outline">
              {{ emailSending ? '...' : emailSent ? contactFieldCopy.sent : emailError ? emailError : I18N[lang].contact.emailBtn }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>