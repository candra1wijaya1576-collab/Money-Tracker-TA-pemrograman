<script setup>
import { useRoute } from 'vue-router';
import AppSidebar from './components/AppSidebar.vue'
import AppNavbar from './components/AppNavbar.vue'

const route = useRoute()

const authPages = ['/login', '/register']
</script>

<template>
   <div v-if="authPages.includes(route.path)">
    <router-view />
  </div>

  <div v-else class="app-layout">
    <AppSidebar />

    <main class="main-content">
      <AppNavbar />
      <router-view />
    </main>
  </div>
</template>
