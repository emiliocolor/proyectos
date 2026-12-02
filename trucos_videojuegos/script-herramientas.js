/* ============================================
   HEADER Y FOOTER DINÁMICOS - EmilioColor®
   Versión minimalista
   ============================================ */

(function () {
  'use strict';

  // -------- CONFIGURACIÓN --------
  const CONFIG = {
    siteName: 'EmilioColor®',
    logoUrl: 'https://emiliocolor.com/img-logos/logo_transparente_alargado.png',
    logoAlt: 'EmilioColor®',
    homeUrl: 'https://emiliocolor.com',
    year: new Date().getFullYear()
  };

  // -------- HEADER HTML --------
  function buildHeader() {
    return `
      <header class="main-header">
        <div class="header-container">
          <a href="${CONFIG.homeUrl}" class="header-logo" aria-label="${CONFIG.siteName} - Inicio">
            <img src="${CONFIG.logoUrl}" alt="${CONFIG.logoAlt}">
          </a>
          <nav class="header-nav" aria-label="Navegación principal">
            <a href="${CONFIG.homeUrl}" class="header-nav-link">
              <i class="fas fa-house"></i>
              <span>Inicio</span>
            </a>
          </nav>
        </div>
      </header>
    `;
  }

  // -------- FOOTER HTML --------
  function buildFooter() {
    return `
      <footer class="main-footer">
        <div class="footer-container">
            <p>&copy; ${CONFIG.year} ${CONFIG.siteName}. Todos los derechos reservados.</p>
        </div>
      </footer>
    `;
  }

  // -------- INYECTAR --------
  function injectHeader() {
    const container = document.getElementById('dynamic-header');
    if (container) container.innerHTML = buildHeader();
  }

  function injectFooter() {
    const container = document.getElementById('footer-container') ||
                      document.getElementById('dynamic-footer');
    if (container) container.innerHTML = buildFooter();
  }

  // -------- EXPONER GLOBALMENTE --------
  window.loadHeader = injectHeader;
  window.loadFooter = injectFooter;

  // Auto-inyección al cargar el DOM
  document.addEventListener('DOMContentLoaded', function () {
    injectHeader();
    injectFooter();
  });
})();