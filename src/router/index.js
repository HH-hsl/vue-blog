import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/Login.vue')
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('../views/Register.vue')
    },
    {
      path: '/',
      name: 'Home',
      component: () => import('../views/Home/index.vue'),
      children: [
        {
          path: '/post/:id',
          name: 'PostDetail',
          component: () => import('../views/Detail.vue')
        }
      ],

    },
    {
      path: '/loginform',
      component: () => import('../views/LoginForm.vue')
    }
  ],
})

export default router
