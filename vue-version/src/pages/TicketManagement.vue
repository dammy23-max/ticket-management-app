<template>
  <div class="ticket-management">
    <header class="page-header">
      <div class="container">
        <h1>Ticket Management</h1>
        <button 
          @click="showForm = true"
          class="btn btn-primary"
        >
          Create New Ticket
        </button>
      </div>
    </header>

    <div class="container">
      <div class="tickets-list">
        <div v-if="ticketStore.tickets.length === 0" class="empty-state">
          <p>No tickets yet. Create your first ticket!</p>
        </div>
        <div 
          v-else
          v-for="ticket in ticketStore.tickets" 
          :key="ticket.id" 
          class="ticket-card"
        >
          <div class="ticket-info">
            <h3>{{ ticket.title }}</h3>
            <p>{{ ticket.description || 'No description provided' }}</p>
            <div class="ticket-meta">
              <span :class="`status status-${ticket.status}`">
                {{ ticket.status.replace('_', ' ') }}
              </span>
              <span :class="`priority priority-${ticket.priority}`">
                {{ ticket.priority }}
              </span>
              <span class="date">Created: {{ formatDate(ticket.createdAt) }}</span>
            </div>
          </div>
          <div class="ticket-actions">
            <button 
              @click="openEditForm(ticket)"
              class="btn btn-secondary btn-sm"
            >
              Edit
            </button>
            <button 
              @click="deleteConfirm = ticket.id"
              class="btn btn-danger btn-sm"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Create Ticket Form -->
    <TicketForm
      :isOpen="showForm"
      @save="handleCreateTicket"
      @cancel="closeForm"
    />

    <!-- Edit Ticket Form -->
    <TicketForm
      :isOpen="!!editingTicket"
      :ticket="editingTicket"
      @save="handleEditTicket"
      @cancel="closeForm"
    />

    <!-- Delete Confirmation Modal -->
    <div v-if="deleteConfirm" class="modal-overlay">
      <div class="modal-content">
        <div class="modal-header">
          <h2>Confirm Delete</h2>
        </div>
        <div class="modal-body">
          <p>Are you sure you want to delete this ticket? This action cannot be undone.</p>
        </div>
        <div class="form-actions">
          <button 
            @click="deleteConfirm = null"
            class="btn btn-secondary"
          >
            Cancel
          </button>
          <button 
            @click="handleDeleteTicket(deleteConfirm)"
            class="btn btn-danger"
          >
            Delete Ticket
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useTicketStore } from '@/stores/ticket'
import TicketForm from '@/components/TicketForm.vue'

export default {
  name: 'TicketManagement',
  components: {
    TicketForm
  },
  setup() {
    const ticketStore = useTicketStore()
    const showForm = ref(false)
    const editingTicket = ref(null)
    const deleteConfirm = ref(null)

    const handleCreateTicket = (ticketData) => {
      ticketStore.createTicket(ticketData)
      showForm.value = false
    }

    const handleEditTicket = (ticketData) => {
      ticketStore.updateTicket(editingTicket.value.id, ticketData)
      editingTicket.value = null
    }

    const handleDeleteTicket = (id) => {
      ticketStore.deleteTicket(id)
      deleteConfirm.value = null
    }

    const openEditForm = (ticket) => {
      editingTicket.value = ticket
    }

    const closeForm = () => {
      showForm.value = false
      editingTicket.value = null
    }

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    }

    return {
      ticketStore,
      showForm,
      editingTicket,
      deleteConfirm,
      handleCreateTicket,
      handleEditTicket,
      handleDeleteTicket,
      openEditForm,
      closeForm,
      formatDate
    }
  }
}
</script>