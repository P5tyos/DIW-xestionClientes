import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'

import { createPinia } from 'pinia'
	const pinia = createPinia()
	// Pinia antes ca o router: o router usa a sesión (authStore) en cada cambio de páxina
	createApp(App).use(pinia).use(router).mount('#app')