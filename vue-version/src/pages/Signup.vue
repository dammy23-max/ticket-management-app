<template>
  <div class="auth-page">
    <div class="auth-container">
      <h2>Create Your Account</h2>
      <div v-if="error" class="error-message">{{ error }}</div>
      
      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label>Email</label>
          <input
            type="email"
            v-model="email"
            required
          />
        </div>
        
        <div class="form-group">
          <label>Password</label>
          <input
            type="password"
            v-model="password"
            required
          />
        </div>

        <div class="form-group">
          <label>Confirm Password</label>
          <input
            type="password"
            v-model="confirmPassword"
            required
          />
        </div>
        
        <button type="submit" :disabled="loading" class="btn btn-primary">
          {{ loading ? 'Creating Account...' : 'Sign Up' }}
        </button>
      </form>
      
      <p>
        Already have an account? <router-link to="/auth/login">Login here</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

export default {
  name: 'Signup',
  setup() {
    const email = ref('')
    const password = ref('')
    const confirmPassword = ref('')
    const error = ref('')
    const loading = ref(false)
    
    const authStore = useAuthStore()
    const router = useRouter()

    const handleSubmit = async () => {
      error.value = ''

      if (password.value !== confirmPassword.value) {
        error.value = 'Passwords do not match'
        return
      }

      loading.value = true

      try {
        await authStore.signup(email.value, password.value, confirmPassword.value)
        // Redirect to dashboard after successful signup
        router.push('/dashboard')
      } catch (err) {
        error.value = 'Failed to create account. Please try again.'
      } finally {
        loading.value = false
      }
    }

    return {
      email,
      password,
      confirmPassword,
      error,
      loading,
      handleSubmit
    }
  }
}
</script>