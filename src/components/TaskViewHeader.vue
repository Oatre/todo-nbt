<template>
  <div class="mb-8 flex items-center justify-between">
    <div class="flex-1"></div>
    <h1 class="text-3xl font-bold flex-1 text-center">Gjøremålsliste</h1>
    <div class="flex-1 flex justify-end">
      <button
        @click="logout"
        class="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition-colors"
      >
        Logg ut
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import router from '@/router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const logout = () => {
  auth.logout()
  router.push('/login')
}
</script>
