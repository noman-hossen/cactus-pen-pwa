import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { registerSW } from "virtual:pwa-register";

registerSW({ immediate: true });


// Create the app
const app = createApp(App)

// Use Pinia
const pinia = createPinia()
app.use(pinia)

// Mount the app
app.mount('#app')