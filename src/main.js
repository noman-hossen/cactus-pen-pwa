import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { registerSW } from "virtual:pwa-register";

registerSW({ immediate: true });

// Handle PWA install prompt
let deferredPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent the mini-infobar from appearing on mobile
  e.preventDefault();
  // Stash the event for later use
  deferredPrompt = e;
  // Store in window for access from App component
  window.deferredPrompt = deferredPrompt;
  console.log('Install prompt event captured');
});

window.addEventListener('appinstalled', () => {
  console.log('PWA was installed');
  deferredPrompt = null;
  window.deferredPrompt = null;
});

// Create the app
const app = createApp(App)

// Use Pinia
const pinia = createPinia()
app.use(pinia)

// Mount the app
app.mount('#app')