import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const loading = ref(false)

  const isAuthenticated = computed(() => !!user.value)

  // Initialize auth state from localStorage
  const initializeAuth = () => {
    const token = localStorage.getItem('ticketapp_session')
    if (token) {
      try {
        user.value = JSON.parse(token)
      } catch (e) {
        // If parsing fails, clear the invalid token
        localStorage.removeItem('ticketapp_session')
        user.value = null
      }
    }
  }

  const login = async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          const userData = { email, token: 'mock-jwt-token' }
          localStorage.setItem('ticketapp_session', JSON.stringify(userData))
          user.value = userData
          resolve(userData)
        } else {
          reject(new Error('Invalid credentials'))
        }
      }, 1000)
    })
  }

  const signup = async (email, password, confirmPassword) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password && password === confirmPassword) {
          const userData = { email, token: 'mock-jwt-token' }
          localStorage.setItem('ticketapp_session', JSON.stringify(userData))
          user.value = userData
          resolve(userData)
        } else {
          reject(new Error('Registration failed'))
        }
      }, 1000)
    })
  }

  const logout = () => {
    localStorage.removeItem('ticketapp_session')
    localStorage.removeItem('ticketapp_tickets') // Also clear tickets if needed
    user.value = null
  }

  // Call initialize on store creation
  initializeAuth()

  return {
    user,
    loading,
    isAuthenticated,
    initializeAuth,
    login,
    signup,
    logout
  }
})