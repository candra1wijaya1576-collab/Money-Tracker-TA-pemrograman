
import { createRouter, createWebHistory } from 'vue-router'

import DashboardView from '../views/DashboardView.vue'
import TransactionsView from '../views/TransactionView.vue'
import BudgetView from '../views/BudgetView.vue'
import ReportsView from '../views/ReportView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'

const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    component: DashboardView
  },
  {
    path: '/transactions',
    component: TransactionsView
  },
  {
    path: '/budget',
    component: BudgetView
  },
  {
    path: '/reports',
    component: ReportsView
  },
  {
    path: '/login',
    component: LoginView
  },
  {
    path: '/register',
    component: RegisterView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
