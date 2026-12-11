<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div>
        <strong>Jesús Alberto Jiménez Javeliano</strong>
        <p>Lima, Perú · Software & Sistemas (ISIL), Psicología y Política Social (UNMSM), Neurociencias (UNMSM / UPCH) y Fisioterapia (San Pablo).</p>
      </div>
      <div class="footer-links">
        <a href="https://github.com/jesusJimenezJ" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://jesusjimenezj.github.io/ccomunes-web-portal/" target="_blank" rel="noopener noreferrer">CCOMUNES</a>
        <a href="./llms.txt">llms.txt</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 2.5rem 0;
  font-size: 0.86rem;
  color: var(--text-secondary);
}
.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
.footer strong {
  color: var(--text-primary);
}
.footer-links {
  display: flex;
  gap: 1.25rem;
}
.footer-links a {
  color: var(--text-secondary);
  text-decoration: none;
}
.footer-links a:hover {
  color: var(--accent-tech);
}
</style>
