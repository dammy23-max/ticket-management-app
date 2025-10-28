<template>
  <div class="dashboard">
    <header class="dashboard-header">
      <div class="container">
        <h1>Dashboard</h1>
        <div class="user-info">
          <span>Welcome, {{ authStore.user?.email }}</span>
          <button @click="handleLogout" class="btn btn-secondary">
            Logout
          </button>
        </div>
      </div>
    </header>

    <div class="container">
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Tickets</h3>
          <p class="stat-number">{{ stats.total }}</p>
        </div>
        <div class="stat-card">
          <h3>Open Tickets</h3>
          <p class="stat-number">{{ stats.open }}</p>
        </div>
        <div class="stat-card">
          <h3>In Progress</h3>
          <p class="stat-number">{{ stats.inProgress }}</p>
        </div>
        <div class="stat-card">
          <h3>Resolved</h3>
          <p class="stat-number">{{ stats.closed }}</p>
        </div>
      </div>

      <div class="dashboard-actions">
        <router-link to="/tickets" class="btn btn-primary">
          Manage Tickets
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import { useTicketStore } from '@/stores/ticket'
import { computed } from 'vue'
import { useRouter } from 'vue-router'

export default {
  name: 'Dashboard',
  setup() {
    const authStore = useAuthStore()
    const ticketStore = useTicketStore()
    const router = useRouter()

    const stats = computed(() => ticketStore.getTicketStats())

    const handleLogout = () => {
      authStore.logout()
      // Redirect to home page after logout
      router.push('/')
    }

    return {
      authStore,
      stats,
      handleLogout
    }
  }
}
</script>