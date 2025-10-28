import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  {
    path: '/',
    name: 'landing',
    component: () => import('@/pages/LandingPage.vue')
  },
  {
    path: '/auth/login',
    name: 'login',
    component: () => import('@/pages/Login.vue')
  },
  {
    path: '/auth/signup',
    name: 'signup',
    component: () => import('@/pages/Signup.vue')
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/pages/Dashboard.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/tickets',
    name: 'tickets',
    component: () => import('@/pages/TicketManagement.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Enhanced auth guard
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // If route requires auth and user is not authenticated, redirect to login
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/auth/login')
  } 
  // If user is already authenticated and tries to access login/signup, redirect to dashboard
  else if ((to.name === 'login' || to.name === 'signup') && authStore.isAuthenticated) {
    next('/dashboard')
  } 
  // Otherwise, proceed normally
  else {
    next()
  }
})

export default router