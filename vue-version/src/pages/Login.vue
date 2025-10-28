<template>
  <div class="auth-page">
    <div class="auth-container">
      <h2>Login to Your Account</h2>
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
        
        <button type="submit" :disabled="loading" class="btn btn-primary">
          {{ loading ? 'Logging in...' : 'Login' }}
        </button>
      </form>
      
      <p>
        Don't have an account? <router-link to="/auth/signup">Sign up here</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

export default {
  name: 'Login',
  setup() {
    const email = ref('')
    const password = ref('')
    const error = ref('')
    const loading = ref(false)
    
    const authStore = useAuthStore()
    const router = useRouter()

    const handleSubmit = async () => {
      error.value = ''
      loading.value = true

      try {
        await authStore.login(email.value, password.value)
        // Redirect to dashboard after successful login
        router.push('/dashboard')
      } catch (err) {
        error.value = 'Failed to login. Please check your credentials.'
      } finally {
        loading.value = false
      }
    }

    return {
      email,
      password,
      error,
      loading,
      handleSubmit
    }
  }
}
</script>