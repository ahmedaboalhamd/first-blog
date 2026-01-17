import Home from '@/Views/Home.vue';
import Login from '@/Views/login.vue';
import Register from '@/Views/Register.vue';
import { createRouter, createWebHistory } from 'vue-router'
import  {Auth}  from '@/firebase/config'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name:'login',
      path:'/login',
      component:Login,
      meta:{
        requireAuth:false
      }
    },
    {
      name:'register',
      path:'/register',
      component:Register,
      meta:{
        requireAuth:false
      }
    },
    {
      name:'home',
      path:'/home',
      component:Home,
      meta:{
        requireAuth:true
      }
    }
  ],
})


router.beforeEach((to,from,next) =>{
  const user = Auth.currentUser;
  if(to.meta.requireAuth && !user){
    next('/login')
  }
  else{
    next()
  }
})

export default router
