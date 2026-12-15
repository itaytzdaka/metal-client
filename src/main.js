import { createApp } from 'vue'
import '@fontsource-variable/heebo'
import './styles/main.css'
import './styles/accessibility.css'
import App from './App.vue'
import router from './router'
import { initAccessibility } from './accessibility/settings'

initAccessibility()

createApp(App).use(router).mount('#app')
