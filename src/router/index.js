import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/Home.vue'),
    },
    {
      path: '/home',
      redirect: '/',
    },
    {
      path: '/manager',
      redirect: '/manager/production',
    },
    {
      path: '/manager/production',
      name: 'manager-production',
      component: () => import('../views/manager/Production.vue'),
    },
    {
      path: '/manager/goals',
      name: 'manager-goals',
      component: () => import('../views/manager/Goals.vue'),
    },
    {
      path: '/manager/collaborators',
      name: 'manager-collaborators',
      component: () => import('../views/manager/Collaborators.vue'),
    },
    {
      path: '/manager/roles',
      name: 'manager-roles',
      component: () => import('../views/manager/Roles.vue'),
    },
    {
      path: '/manager/stores',
      name: 'manager-stores',
      component: () => import('../views/manager/Stores.vue'),
    },
    {
      path: '/manager/rules',
      name: 'manager-rules',
      component: () => import('../views/manager/Rules.vue'),
    },
    {
      path: '/auth/sign-in',
      name: 'auth-sign-in',
      component: () => import('../views/AuthForm.vue'),
    },
    {
      path: '/collaborator/simulator',
      name: 'collaborator-simulator',
      component: () => import('../views/collaborator/Simulator.vue'),
    },
  ],
})

export default router
