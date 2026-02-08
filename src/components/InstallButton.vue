<template>
  <button 
    v-if="showInstallButton" 
    class="install-button"
    @click="handleInstall"
    aria-label="Install Cactus Pen"
  >
    <svg class="install-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2V14M12 14L7 9M12 14L17 9M2 20H22" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span>Install</span>
  </button>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const showInstallButton = ref(false)

onMounted(() => {
  // Check if deferredPrompt is available
  if (window.deferredPrompt) {
    showInstallButton.value = true
  }

  // Listen for beforeinstallprompt event
  window.addEventListener('beforeinstallprompt', () => {
    showInstallButton.value = true
  })

  // Hide button when app is installed
  window.addEventListener('appinstalled', () => {
    showInstallButton.value = false
    console.log('App successfully installed!')
  })
})

const handleInstall = async () => {
  if (!window.deferredPrompt) {
    return
  }

  // Show the install prompt
  window.deferredPrompt.prompt()
  
  // Wait for user to respond to the prompt
  const { outcome } = await window.deferredPrompt.userChoice
  console.log(`User response to install prompt: ${outcome}`)
  
  // Clear the saved prompt since it can only be used once
  window.deferredPrompt = null
  showInstallButton.value = false
}
</script>

<style scoped>
.install-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: linear-gradient(135deg, #0aecd0 0%, #0dbfad 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(10, 236, 208, 0.3);
}

.install-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(10, 236, 208, 0.4);
}

.install-button:active {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(10, 236, 208, 0.2);
}

.install-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .install-button {
    padding: 8px 12px;
    font-size: 12px;
  }

  .install-icon {
    width: 16px;
    height: 16px;
  }
}
</style>
