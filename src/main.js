import { createApp } from 'vue'

// Importerar Bootstraps CSS
import 'bootstrap/dist/css/bootstrap.min.css' 

// Importerar projektets egen CSS
import './style.css'

// Importerar huvudkomponenten
import App from './App.vue'


// Skapar och startar Vue-applikationen
createApp(App).mount('#app')
