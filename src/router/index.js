import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TrajectoryView from '../views/TrajectoryView.vue'
import ProjectsView from '../views/ProjectsView.vue'
import ServicesView from '../views/ServicesView.vue'
import ContactView from '../views/ContactView.vue'

export const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/trayectoria', name: 'trajectory', component: TrajectoryView },
  { path: '/proyectos', name: 'projects', component: ProjectsView },
  { path: '/servicios', name: 'services', component: ServicesView },
  { path: '/contacto', name: 'contact', component: ContactView },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

export function createAppRouter() {
  const isServer = typeof window === 'undefined'
  return createRouter({
    history: isServer
      ? createMemoryHistory(import.meta.env.BASE_URL)
      : createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      return { top: 0, behavior: 'smooth' }
    }
  })
}