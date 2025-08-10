import { createRouter, createWebHistory } from 'vue-router'
import DashboardLayout from '@/pages/DashboardLayout.vue'
import PatientList from '@/pages/PatientList.vue'
import PatientDetails from '@/pages/PatientDetails.vue'
import Settings from '@/pages/Settings.vue'

const routes = [
    {
      path: '/dashboard_layout',
      name: 'dashboard_layout',
      component: DashboardLayout,
      children: [
        {
            path: '/patient-list',
            name: 'patient-list',
            component: PatientList,
        },
        {
            path: '/patient-details',
            name: 'patient-details',
            component: PatientDetails,
        },
        {
            path: '/settings',
            name: 'settings',
            component: Settings,
        },
        {
            path: '/settings',
            name: 'settings',
            component: Settings,
        },
        {
            path: '/settings',
            name: 'settings',
            component: Settings,
        },
        {
            path: '/settings',
            name: 'settings',
            component: Settings,
        }
      ]
    }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
