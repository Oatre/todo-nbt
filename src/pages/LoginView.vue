<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
  >
    <div class="bg-gray-800 p-10 rounded-xl shadow-2xl w-full max-w-md border border-gray-700">
      <h1 class="text-3xl font-bold text-center mb-8 text-gray-100">Gjøremålsliste</h1>

      <form @submit.prevent="loginUser" class="space-y-6">
        <!-- Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-300 mb-2"> E-post </label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="din@epost.no"
            required
            class="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-gray-100 placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>

        <!-- Password -->
        <div>
          <label for="password" class="block text-sm font-medium text-gray-300 mb-2">
            Passord
          </label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Ditt passord"
            required
            class="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-gray-100 placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          />
        </div>

        <!-- Login button -->
        <button
          type="submit"
          class="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-lg hover:shadow-xl"
        >
          Logg inn
        </button>
      </form>

      <!-- errors -->
      <p
        v-if="error"
        class="mt-6 text-red-400 text-sm text-center bg-red-950 border border-red-800 py-2 rounded-lg"
      >
        {{ error }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()
const auth = useAuthStore()

const loginUser = async () => {
  try {
    await auth.login(email.value, password.value)
    router.push('/app')
  } catch (e: unknown) {
    if (e instanceof Error) {
      error.value = e.message
    } else {
      error.value = 'Invalid email or password'
    }
  }
}
</script>
