import { defineStore } from 'pinia'
import axios from 'axios'

interface AuthState {
  token: string | null
}

interface LoginResponse {
  access_token: string
  refresh_token?: string
  token_type?: string
  expires_in?: number
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    token: sessionStorage.getItem('token') || null,
  }),
  getters: {
    isAuthenticated: (state): boolean => !!state.token,
  },
  actions: {
    async login(email: string, password: string): Promise<void> {
      const res = await axios.post<LoginResponse>(
        'https://taskapi.app01.transportsys.no/auth/login',
        { email, password },
      )

      const token = res.data.access_token

      if (!token) {
        throw new Error('Login failed - no token in response')
      }

      this.token = token
      sessionStorage.setItem('token', token)

      console.log('Login successful!')
    },
    logout(): void {
      this.token = null
      sessionStorage.removeItem('token')
    },
  },
})
