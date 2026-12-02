import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './index.css'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/source-sans-3'

const app = createApp(App)

app.use(router)

app.mount('#app')
