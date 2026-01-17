import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import  {Auth}  from '@/firebase/config';
import { onAuthStateChanged } from 'firebase/auth';



let app;

 onAuthStateChanged(Auth,()=>{

    if(!app){
          app = createApp(App)
          app.use(router)
         app.mount('#app')
    }
 })

