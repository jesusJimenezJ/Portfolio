<script setup>
defineProps({
  theme: { type: String, required: true }
})
defineEmits(['toggle-theme'])
</script>

<template>
  <header class="navbar">
    <div class="container nav-inner">
      <a href="#" class="brand" aria-label="Inicio - Jesús Jiménez">
        <span class="brand-mark">JJ</span>
        <span class="brand-name">Jesús Jiménez</span>
      </a>

      <nav class="nav-links" aria-label="Navegación principal">
        <a href="#trayectoria">Trayectoria y Estudios</a>
        <a href="#proyectos">Proyectos</a>
        <a href="#servicios">Servicios</a>
        <a href="#contacto" class="nav-cta">Agendar / Cotizar</a>
      </nav>

      <button
        type="button"
        class="theme-btn"
        @click="$emit('toggle-theme')"
        :aria-label="theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'"
      >
        <span v-if="theme === 'light'">☾</span>
        <span v-else>☀</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: color-mix(in srgb, var(--bg-primary) 85%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-subtle);
}
.nav-inner {
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.brand {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  color: var(--text-primary);
  font-weight: 700;
}
.brand-mark {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: var(--text-primary);
  color: var(--bg-primary);
  font-family: var(--font-serif);
  display: grid;
  place-items: center;
  font-size: 1rem;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}
.nav-links a {
  text-decoration: none;
  color: var(--text-secondary);
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.2s;
}
.nav-links a:hover {
  color: var(--text-primary);
}
.nav-links .nav-cta {
  padding: 0.45rem 1rem;
  border-radius: 999px;
  background: var(--accent-tech-soft);
  color: var(--accent-tech);
  font-weight: 600;
}
.theme-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-primary);
  cursor: pointer;
  font-size: 1.05rem;
  display: grid;
  place-items: center;
}
@media (max-width: 720px) {
  .nav-links a:not(.nav-cta) {
    display: none;
  }
}
</style>
