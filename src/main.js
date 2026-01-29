import { createApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import DepylPreset from './depyl-preset'
import Tooltip from 'primevue/tooltip'
import ToastService from 'primevue/toastservice'
import 'primeicons/primeicons.css'

import App from './App.vue'
import router from './router'
import './style.css'

const app = createApp(App)
app.directive('tooltip', Tooltip)
app.use(createPinia())
app.use(PrimeVue, {
  theme: {
    preset: DepylPreset,
    options: {
      prefix: 'p',
      darkModeSelector: false,
    },
    cssLayer: {
      name: 'primevue',
      order: 'primevue, tailwindcss',
    },
  },
})
app.use(ToastService)
app.use(router)

app.mount('#app')
