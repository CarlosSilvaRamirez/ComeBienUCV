// ============================================
// Come Bien UCV — App Entry Point
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Apply saved theme (light / dark / auto)
  PreferencesService.applyTheme();

  // React to system theme changes when in "auto"
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => {
      if (PreferencesService.getTheme() === 'auto') PreferencesService.applyTheme();
    });
  }

  // Toast + global ripple (bound once, avoids per-render leaks)
  Toast.init();
  Motion.bindRipple();

  // Router renders the first page
  Router.init();

  // Register service worker (PWA)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
});
