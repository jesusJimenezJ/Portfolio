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
const WEB3FORMS_KEY = 'af2edfb1-84b9-4608-ab58-002a53abdd53'

const clientName = ref('')
const clientContact = ref('')
const selectedServiceId = ref('dev-web')
const modalityIndex = ref(0)
const notes = ref('')

const showEmailModal = ref(false)
const emailSending = ref(false)
const emailSent = ref(false)
const emailError = ref('')
const copiedAll = ref(false)

const uiCopy = computed(() => {
  const map = {
    es: {
      label: 'Tu correo o celular (para responderte)',
      placeholder: 'Ej. ana@correo.com / +51 987 654 321',
      prefix: '\nMedio de contacto: ',
      missing: 'Ingresa tu correo o celular',
      modalTitle: 'Enviar consulta por correo',
      modalTo: 'Para:',
      modalSubject: 'Asunto:',
      modalSendBtn: 'Confirmar y enviar ahora',
      modalSending: 'Enviando...',
      modalSentTitle: '¡Mensaje enviado correctamente!',
      modalSentDesc: 'Jesús recibió tu consulta y te responderá pronto al medio de contacto que dejaste.',
      modalCopyBtn: 'Copiar correo y mensaje',
      modalCopied: '✓ Copiado al portapapeles',
      modalClose: 'Cerrar',
      noKeyHint: 'Configura tu clave Web3Forms para envío automático o usa el botón de copiar.'
    },
    en: {
      label: 'Your email or phone (for reply)',
      placeholder: 'e.g. ana@email.com / +51 987 654 321',
      prefix: '\nContact info: ',
      missing: 'Enter your email or phone',
      modalTitle: 'Send inquiry by email',
      modalTo: 'To:',
      modalSubject: 'Subject:',
      modalSendBtn: 'Confirm and send now',
      modalSending: 'Sending...',
      modalSentTitle: 'Message sent successfully!',
      modalSentDesc: 'Jesús received your inquiry and will reply soon via your contact info.',
      modalCopyBtn: 'Copy email & message',
      modalCopied: '✓ Copied to clipboard',
      modalClose: 'Close',
      noKeyHint: 'Set your Web3Forms key for direct send or use the copy button.'
    },
    fr: {
      label: 'Votre e-mail ou téléphone (pour vous répondre)',
      placeholder: 'Ex. ana@email.com / +51 987 654 321',
      prefix: '\nContact : ',
      missing: 'Indiquez votre e-mail ou téléphone',
      modalTitle: 'Envoyer la demande par e-mail',
      modalTo: 'À :',
      modalSubject: 'Objet :',
      modalSendBtn: 'Confirmer et envoyer',
      modalSending: 'Envoi...',
      modalSentTitle: 'Message envoyé avec succès !',
      modalSentDesc: 'Jesús a bien reçu votre message et vous répondra rapidement.',
      modalCopyBtn: 'Copier l’e-mail et le message',
      modalCopied: '✓ Copié dans le presse-papiers',
      modalClose: 'Fermer',
      noKeyHint: 'Configurez votre clé Web3Forms ou utilisez le bouton copier.'
    },
    pt: {
      label: 'Seu e-mail ou celular (para resposta)',
      placeholder: 'Ex. ana@email.com / +51 987 654 321',
      prefix: '\nContato: ',
      missing: 'Informe seu e-mail ou celular',
      modalTitle: 'Enviar consulta por e-mail',
      modalTo: 'Para:',
      modalSubject: 'Assunto:',
      modalSendBtn: 'Confirmar e enviar agora',
      modalSending: 'Enviando...',
      modalSentTitle: 'Mensagem enviada com sucesso!',
      modalSentDesc: 'Jesús recebeu sua mensagem e responderá em breve.',
      modalCopyBtn: 'Copiar e-mail e mensagem',
      modalCopied: '✓ Copiado para a área de transferência',
      modalClose: 'Fechar',
      noKeyHint: 'Configure sua chave Web3Forms ou use o botão copiar.'
    },
    it: {
      label: 'La tua e-mail o cellulare (per risponderti)',
      placeholder: 'Es. giulia@email.com / +39 333 123 4567',
      prefix: '\nContatto: ',
      missing: 'Inserisci la tua e-mail o cellulare',
      modalTitle: 'Invia richiesta per e-mail',
      modalTo: 'A:',
      modalSubject: 'Oggetto:',
      modalSendBtn: 'Conferma e invia ora',
      modalSending: 'Invio in corso...',
      modalSentTitle: 'Messaggio inviato con successo!',
      modalSentDesc: 'Jesús ha ricevuto la tua richiesta e ti risponderà al più presto.',
      modalCopyBtn: 'Copia e-mail e messaggio',
      modalCopied: '✓ Copiato negli appunti',
      modalClose: 'Chiudi',
      noKeyHint: 'Configura la chiave Web3Forms o usa il pulsante copia.'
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

const mailSubject = computed(() =>
  I18N[props.lang].contact.mailSubject(selectedServiceName.value)
)

watch(() => props.preselected, (val) => {
  if (val?.serviceId) selectedServiceId.value = val.serviceId
})

const generatedMessage = computed(() => {
  const c = I18N[props.lang].contact
  const greeting = clientName.value.trim() ? c.msgGreetingNamed(clientName.value.trim()) : c.msgGreetingAnon
  const contactPart = clientContact.value.trim() ? `${uiCopy.value.prefix}${clientContact.value.trim()}` : ''
  const notePart = notes.value.trim() ? c.msgContext(notes.value.trim()) : ''
  return `${greeting} ${c.msgBody(selectedServiceName.value, selectedModalityName.value)}${contactPart}${notePart}${c.msgClosing}`
})

const whatsappHref = computed(() =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(generatedMessage.value)}`
)

function openEmailModal() {
  emailError.value = ''
  if (!clientContact.value.trim()) {
    emailError.value = uiCopy.value.missing
    document.getElementById('c-contact')?.focus()
    return
  }
  emailSent.value = false
  copiedAll.value = false
  showEmailModal.value = true
}

function closeEmailModal() {
  showEmailModal.value = false
}

async function copyEmailPackage() {
  const fullText = `Para: ${CONTACT_EMAIL}\nAsunto: ${mailSubject.value}\n\n${generatedMessage.value}`
  try {
    await navigator.clipboard.writeText(fullText)
    copiedAll.value = true
    setTimeout(() => { copiedAll.value = false }, 3000)
  } catch {
    copiedAll.value = false
  }
}

async function submitInModal() {
  emailError.value = ''
  if (!WEB3FORMS_KEY || WEB3FORMS_KEY.includes('TU_UUID') || WEB3FORMS_KEY.includes('PEGA_')) {
    emailError.value = uiCopy.value.noKeyHint
    return
  }

  emailSending.value = true
  const contactVal = clientContact.value.trim()
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal)

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: mailSubject.value,
        from_name: clientName.value.trim() || 'Visitante Portafolio',
        replyto: isEmail ? contactVal : CONTACT_EMAIL,
        contacto_cliente: contactVal,
        message: generatedMessage.value
      })
    })
    const data = await res.json()
    if (data.success) {
      emailSent.value = true
    } else {
      emailError.value = uiCopy.value.noKeyHint
    }
  } catch {
    emailError.value = uiCopy.value.noKeyHint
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
            <label for="c-contact">{{ uiCopy.label }}</label>
            <input id="c-contact" v-model="clientContact" type="text" :placeholder="uiCopy.placeholder" />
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
            <button type="button" @click="openEmailModal" class="btn btn-outline">
              {{ emailError && !showEmailModal ? emailError : I18N[lang].contact.emailBtn }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal emergente dentro de la misma página -->
    <div v-if="showEmailModal" class="modal-backdrop" @click.self="closeEmailModal">
      <div class="modal-card" role="dialog" aria-modal="true" :aria-label="uiCopy.modalTitle">
        <div class="modal-header">
          <h3>{{ uiCopy.modalTitle }}</h3>
          <button type="button" class="modal-close-x" @click="closeEmailModal" aria-label="Cerrar">&times;</button>
        </div>

        <div v-if="emailSent" class="modal-success">
          <div class="modal-check">✓</div>
          <h4>{{ uiCopy.modalSentTitle }}</h4>
          <p>{{ uiCopy.modalSentDesc }}</p>
          <button type="button" class="btn btn-primary" @click="closeEmailModal">{{ uiCopy.modalClose }}</button>
        </div>

        <div v-else class="modal-body">
          <div class="modal-meta">
            <div><strong>{{ uiCopy.modalTo }}</strong> {{ CONTACT_EMAIL }}</div>
            <div><strong>{{ uiCopy.modalSubject }}</strong> {{ mailSubject }}</div>
          </div>

          <pre class="message-preview modal-preview">{{ generatedMessage }}</pre>

          <p v-if="emailError" class="modal-warning">{{ emailError }}</p>

          <div class="modal-actions">
            <button type="button" class="btn btn-primary" @click="submitInModal" :disabled="emailSending">
              {{ emailSending ? uiCopy.modalSending : uiCopy.modalSendBtn }}
            </button>
            <button type="button" class="btn btn-outline" @click="copyEmailPackage">
              {{ copiedAll ? uiCopy.modalCopied : uiCopy.modalCopyBtn }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 9999;
}

.modal-card {
  background: var(--bg-surface, #ffffff);
  color: var(--text-primary, #0f172a);
  border: 1px solid var(--border-subtle, #e2e8f0);
  border-radius: 1.25rem;
  width: 100%;
  max-width: 540px;
  padding: 1.5rem;
  box-shadow: 0 24px 48px -12px rgba(15, 23, 42, 0.25);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.modal-header h3 {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 700;
}

.modal-close-x {
  background: transparent;
  border: none;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  color: inherit;
  opacity: 0.65;
  padding: 0.2rem 0.4rem;
}

.modal-close-x:hover {
  opacity: 1;
}

.modal-meta {
  font-size: 0.88rem;
  display: grid;
  gap: 0.3rem;
  margin-bottom: 0.9rem;
  padding: 0.75rem 0.9rem;
  border-radius: 0.75rem;
  background: var(--bg-muted, #f8fafc);
  border: 1px solid var(--border-subtle, #e2e8f0);
}

.modal-preview {
  max-height: 210px;
  overflow-y: auto;
  margin-bottom: 1rem;
}

.modal-warning {
  font-size: 0.84rem;
  color: #b45309;
  background: #fef3c7;
  padding: 0.6rem 0.85rem;
  border-radius: 0.6rem;
  margin-bottom: 1rem;
}

.modal-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.modal-success {
  text-align: center;
  padding: 1.25rem 0.5rem;
}

.modal-check {
  width: 48px;
  height: 48px;
  border-radius: 999px;
  background: #10b981;
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.75rem;
}

.modal-success h4 {
  margin: 0 0 0.4rem;
  font-size: 1.15rem;
}

.modal-success p {
  margin: 0 0 1.25rem;
  opacity: 0.8;
  font-size: 0.92rem;
}
</style>