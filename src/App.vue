<template>
  <div class="app">
    <AppHeader />
    
    <main class="app-container">
      <div class="generator-wireframe">
        <GeneratorHeader />
        
        <TopicInput />
        
        <OptionsDropdowns />
        
        <GenerateButton />
        
        <ErrorMessage />
        
        <GeneratorOutput />
        
        <LoadingState />
      </div>
    </main>
    
    <AppFooter />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import GeneratorHeader from './components/GeneratorHeader.vue'
import TopicInput from './components/TopicInput.vue'
import OptionsDropdowns from './components/OptionsDropdowns.vue'
import GenerateButton from './components/GenerateButton.vue'
import ErrorMessage from './components/ErrorMessage.vue'
import GeneratorOutput from './components/GeneratorOutput.vue'
import LoadingState from './components/LoadingState.vue'

onMounted(() => {
  // Detect Window Controls Overlay API support
  if (navigator.windowControlsOverlay) {
    document.documentElement.style.colorScheme = 'light'
    
    // Listen for geometry changes
    navigator.windowControlsOverlay.addEventListener('geometrychange', (e) => {
      const rect = e.titlebarAreaRect
      document.documentElement.style.setProperty('--titlebar-area-x', `${rect.x}px`)
      document.documentElement.style.setProperty('--titlebar-area-y', `${rect.y}px`)
      document.documentElement.style.setProperty('--titlebar-area-width', `${rect.width}px`)
      document.documentElement.style.setProperty('--titlebar-area-height', `${rect.height}px`)
    })
    
    // Initial titlebar area info
    const rect = navigator.windowControlsOverlay.getTitlebarAreaRect?.()
    if (rect) {
      document.documentElement.style.setProperty('--titlebar-area-x', `${rect.x}px`)
      document.documentElement.style.setProperty('--titlebar-area-y', `${rect.y}px`)
      document.documentElement.style.setProperty('--titlebar-area-width', `${rect.width}px`)
      document.documentElement.style.setProperty('--titlebar-area-height', `${rect.height}px`)
    }
  }
})
</script>

<style>
/* Global styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  height: 100%;
  width: 100%;
  overflow-x: hidden;
}

/* CSS variables for Window Controls Overlay */
html {
  --titlebar-area-x: 0px;
  --titlebar-area-y: 0px;
  --titlebar-area-width: 0px;
  --titlebar-area-height: 0px;
  
  --safe-area-inset-top: env(safe-area-inset-top, 0px);
  --safe-area-inset-right: env(safe-area-inset-right, 0px);
  --safe-area-inset-bottom: env(safe-area-inset-bottom, 0px);
  --safe-area-inset-left: env(safe-area-inset-left, 0px);
}

/* Color Palette */
:root {
  /* Brand / Primary */
  --primary-dark: #d4a373;     /* cactus green (main actions, logo text) */
  --primary-light: #e8f5ef;    /* soft mint background accents */

  /* Secondary */
  --secondary-dark: #c28b3c;   /* warm sand / pencil wood */
  --secondary-light: #f2d6a2;  /* light sand for cards / highlights */

  /* Text */
  --text-dark: #1e2a26;        /* near-black green (main text) */
  --text-muted: #5f6f68;       /* secondary text, placeholders */

  /* Neutrals */
  --white: #ffffff;
  --light-gray: #f7f4ef;       /* page background */
  --border-color: #d9e2db;     /* subtle borders */
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background: #f7f4ef;
  min-height: 100vh;
  padding: 40px;
  padding-top: max(40px, var(--safe-area-inset-top));
  padding-right: max(40px, var(--safe-area-inset-right));
  padding-bottom: max(40px, var(--safe-area-inset-bottom));
  padding-left: max(40px, var(--safe-area-inset-left));
  color: var(--text-dark);
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-container {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* Matches wireframe exactly */
.generator-wireframe {
  max-width: 800px;
  margin: auto;
  background: var(--white);
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* Mobile responsiveness */
@media (max-width: 768px) {
  body {
    padding: 20px;
    padding-top: max(20px, var(--safe-area-inset-top));
    padding-right: max(20px, var(--safe-area-inset-right));
    padding-bottom: max(20px, var(--safe-area-inset-bottom));
    padding-left: max(20px, var(--safe-area-inset-left));
  }
  
  .generator-wireframe {
    padding: 20px;
    border-radius: 8px;
  }
}

@media (max-width: 480px) {
  body {
    padding: 15px;
    padding-top: max(15px, var(--safe-area-inset-top));
    padding-right: max(15px, var(--safe-area-inset-right));
    padding-bottom: max(15px, var(--safe-area-inset-bottom));
    padding-left: max(15px, var(--safe-area-inset-left));
  }
  
  .generator-wireframe {
    padding: 15px;
  }
}

/* Window Controls Overlay support */
@supports (padding: max(0px)) {
  body {
    padding-top: max(40px, var(--safe-area-inset-top));
  }
}
</style>