<script setup>
import { ref, computed, watch } from 'vue'
import { SERVICES_AXES } from '../data/portfolioData.js'

const props = defineProps({
  preselected: { type: Object, default: null }
})

const WHATSAPP_NUMBER = '51999999999'
const CONTACT_EMAIL = 'jesus.jimenez@ejemplo.com'

const clientName = ref('')
const selectedService = ref('Desarrollo de Software y Aplicaciones Web a Medida')
const modality = ref('Virtual / Remoto')
const notes = ref('')

const allServices = computed(() =>
  SERVICES_AXES.flatMap(axis => axis.services.map(s => ({ axis: axis.shortTitle, name: s.name })))
)

watch(() => props.preselected, (val) => {
  if (val?.service) {
    selectedService.value = val.service
  }
})

const generatedMessage = computed(() => {
  const namePart = clientName.value.trim() ? `Hola Jesús, soy ${clientName.value.trim()}.` : 'Hola Jesús,'
  const notePart = notes.value.trim() ? `\nContexto adicional: ${notes.value.trim()}` : ''
  return `${namePart} Me interesa coordinar respecto al servicio de "${selectedService.value}" (Modalidad: ${modality.value}).${notePart}\n\nQuedo atento a tu disponibilidad.`
})

const whatsappHref = computed(() =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(generatedMessage.value)}`
)

const mailtoHref = computed(() =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Consulta: ${selectedService.value}`)}&body=${encodeURIComponent(generatedMessage.value)}`
)
</script>

<template>
  <section id="contacto" class="section">
    <div class="container">
      <span class="section-eyebrow">Contacto Inteligente</span>
      <h2 class="section-title">Coordina tu sesión, taller o proyecto</h2>
      <p class="section-lead">
        Elige el servicio específico y genera automáticamente tu mensaje listo para enviar por WhatsApp o correo electrónico.
      </p>

      <div class="contact-grid">
        <form class="contact-form" @submit.prevent>
          <div class="field">
            <label for="c-name">Tu nombre o institución</label>
            <input id="c-name" v-model="clientName" type="text" placeholder="Ej. Ana Torres / Organización..." />
          </div>

          <div class="field">
            <label for="c-service">Servicio específico</label>
            <select id="c-service" v-model="selectedService">
              <option v-for="srv in allServices" :key="srv.name" :value="srv.name">
                [{{ srv.axis }}] {{ srv.name }}
              </option>
            </select>
          </div>

          <div class="field">
            <label for="c-modality">Modalidad</label>
            <select id="c-modality" v-model="modality">
              <option>Virtual / Remoto</option>
              <option>Presencial en Lima, Perú</option>
              <option>Híbrido / Por definir</option>
            </select>
          </div>

          <div class="field">
            <label for="c-notes">Detalles o consulta (opcional)</label>
            <textarea id="c-notes" v-model="notes" rows="3" placeholder="Cuéntame brevemente qué necesitas..."></textarea>
          </div>
        </form>

        <div class="preview-box">
          <span class="preview-label">Vista previa del mensaje generado</span>
          <pre class="message-preview">{{ generatedMessage }}</pre>

          <div class="send-actions">
            <a :href="whatsappHref" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              Enviar por WhatsApp ↗
            </a>
            <a :href="mailtoHref" class="btn btn-outline">
              Enviar por Correo ✉
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  align-items: start;
}
.contact-form {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.75rem;
  display: grid;
  gap: 1.15rem;
}
.field {
  display: grid;
  gap: 0.4rem;
}
.field label {
  font-size: 0.85rem;
  font-weight: 600;
}
.field input,
.field select,
.field textarea {
  width: 100%;
  padding: 0.7rem 0.9rem;
  border-radius: 10px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-primary);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.92rem;
}
.preview-box {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.75rem;
}
.preview-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--text-secondary);
  margin-bottom: 0.85rem;
}
.message-preview {
  white-space: pre-wrap;
  font-family: var(--font-sans);
  font-size: 0.94rem;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  padding: 1.25rem;
  color: var(--text-primary);
  margin-bottom: 1.5rem;
  line-height: 1.55;
}
.send-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
@media (max-width: 820px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>
