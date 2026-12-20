
<script setup>
import { useRoute } from 'vue-router'
import { Bell, Search } from 'lucide-vue-next'

const route = useRoute()

const titles = {
  '/dashboard': 'Dashboard',
  '/transactions': 'Transactions',
  '/budget': 'Budget Management',
  '/reports': 'Financial Reports'
}
</script>

<template>
  <header class="navbar">
    <div>
      <h2>{{ titles[route.path] || 'MoneyTrack' }}</h2>
      <p>Welcome back! Manage your finances today.</p>
    </div>

    <div class="navbar-actions">
      <button class="icon-button">
        <Search :size="20" />
      </button>

      <button class="icon-button">
        <Bell :size="20" />
      </button>

      <div class="navbar-avatar">MT</div>
    </div>
  </header>
</template>
