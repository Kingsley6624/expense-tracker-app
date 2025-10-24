import Toast from 'vue-toastification'
import './assests/style.css'
import 'vue-toastification/dist/index.css'
import App from './App.vue'
import { createApp } from 'vue'

const app = createApp(App);
app.use(Toast);
app.mount('#app');
