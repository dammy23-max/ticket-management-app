import { defineStore } from 'pinia'
import { ref, computed, onMounted } from 'vue'

export const useTicketStore = defineStore('ticket', () => {
  const tickets = ref([])
  const loading = ref(true)

  // Load tickets from localStorage on component mount
  onMounted(() => {
    const savedTickets = localStorage.getItem('ticketapp_tickets')
    if (savedTickets) {
      tickets.value = JSON.parse(savedTickets)
    }
    loading.value = false
  })

  // Save tickets to localStorage whenever tickets change
  const saveToLocalStorage = () => {
    localStorage.setItem('ticketapp_tickets', JSON.stringify(tickets.value))
  }

  const createTicket = (ticketData) => {
    const newTicket = {
      id: Date.now().toString(),
      title: ticketData.title,
      description: ticketData.description || '',
      status: ticketData.status,
      priority: ticketData.priority || 'medium',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    tickets.value = [newTicket, ...tickets.value]
    saveToLocalStorage()
    return newTicket
  }

  const updateTicket = (id, ticketData) => {
    const ticketIndex = tickets.value.findIndex(ticket => ticket.id === id)
    if (ticketIndex !== -1) {
      tickets.value[ticketIndex] = {
        ...tickets.value[ticketIndex],
        ...ticketData,
        updatedAt: new Date().toISOString()
      }
      saveToLocalStorage()
    }
  }

  const deleteTicket = (id) => {
    tickets.value = tickets.value.filter(ticket => ticket.id !== id)
    saveToLocalStorage()
  }

  const getTicketStats = () => {
    const total = tickets.value.length
    const open = tickets.value.filter(t => t.status === 'open').length
    const inProgress = tickets.value.filter(t => t.status === 'in_progress').length
    const closed = tickets.value.filter(t => t.status === 'closed').length

    return { total, open, inProgress, closed }
  }

  return {
    tickets,
    loading,
    createTicket,
    updateTicket,
    deleteTicket,
    getTicketStats
  }
})