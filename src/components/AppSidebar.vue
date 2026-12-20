
<script setup>
import { useRoute } from 'vue-router'
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  ChartNoAxesCombined,
  Settings,
  CircleDollarSign
} from 'lucide-vue-next'

const route = useRoute()

const menus = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Transactions', path: '/transactions', icon: ArrowLeftRight },
  { name: 'Budget', path: '/budget', icon: Wallet },
  { name: 'Reports', path: '/reports', icon: ChartNoAxesCombined }
]
</script>

<template>
  <aside class="sidebar">
    <div class="brand">
      <div class="brand-icon">
        <CircleDollarSign :size="25" />
      </div>
      <span>MoneyTrack</span>
    </div>

    <div class="menu-label">MENU</div>

    <nav class="menu">
      <router-link
        v-for="item in menus"
        :key="item.path"
        :to="item.path"
        class="menu-item"
        :class="{ active: route.path === item.path }"
      >
        <component :is="item.icon" :size="20" />
        <span>{{ item.name }}</span>
      </router-link>
    </nav>

    <div class="sidebar-bottom">
      <router-link to="/login" class="menu-item">
        <Settings :size="20" />
        <span>Settings / Login</span>
      </router-link>

      <div class="sidebar-user">
        <div class="avatar">MT</div>
        <div>
          <strong>My Account</strong>
          <small>Personal Finance</small>
        </div>
      </div>
    </div>
  </aside>
</template>
