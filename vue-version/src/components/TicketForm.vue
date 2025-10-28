<template>
  <div v-if="isOpen" class="modal-overlay">
    <div class="modal-content">
      <div class="modal-header">
        <h2>{{ ticket ? 'Edit Ticket' : 'Create New Ticket' }}</h2>
        <button class="close-btn" @click="onCancel">×</button>
      </div>
      
      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="title">Title *</label>
          <input
            type="text"
            id="title"
            v-model="formData.title"
            :class="{ error: errors.title }"
          />
          <span v-if="errors.title" class="error-text">{{ errors.title }}</span>
        </div>

        <div class="form-group">
          <label for="description">Description</label>
          <textarea
            id="description"
            v-model="formData.description"
            rows="4"
            placeholder="Enter ticket description..."
          />
        </div>

        <div class="form-group">
          <label for="status">Status *</label>
          <select
            id="status"
            v-model="formData.status"
            :class="{ error: errors.status }"
          >
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>
          <span v-if="errors.status" class="error-text">{{ errors.status }}</span>
        </div>

        <div class="form-group">
          <label for="priority">Priority</label>
          <select
            id="priority"
            v-model="formData.priority"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div class="form-actions">
          <button type="button" @click="onCancel" class="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" class="btn btn-primary">
            {{ ticket ? 'Update Ticket' : 'Create Ticket' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref, reactive, watch } from 'vue'

export default {
  name: 'TicketForm',
  props: {
    isOpen: Boolean,
    ticket: Object
  },
  emits: ['save', 'cancel'],
  setup(props, { emit }) {
    const formData = reactive({
      title: '',
      description: '',
      status: 'open',
      priority: 'medium'
    })
    
    const errors = reactive({})

    // Reset form when modal opens/closes or ticket changes
    watch([() => props.isOpen, () => props.ticket], () => {
      if (props.ticket) {
        Object.assign(formData, {
          title: props.ticket.title,
          description: props.ticket.description,
          status: props.ticket.status,
          priority: props.ticket.priority
        })
      } else {
        Object.assign(formData, {
          title: '',
          description: '',
          status: 'open',
          priority: 'medium'
        })
      }
      Object.keys(errors).forEach(key => delete errors[key])
    }, { immediate: true })

    const validateForm = () => {
      const newErrors = {}
      
      if (!formData.title.trim()) {
        newErrors.title = 'Title is required'
      }
      
      if (!formData.status) {
        newErrors.status = 'Status is required'
      } else if (!['open', 'in_progress', 'closed'].includes(formData.status)) {
        newErrors.status = 'Status must be open, in_progress, or closed'
      }

      Object.assign(errors, newErrors)
      return Object.keys(newErrors).length === 0
    }

    const handleSubmit = () => {
      if (validateForm()) {
        emit('save', { ...formData })
      }
    }

    const onCancel = () => {
      emit('cancel')
    }

    return {
      formData,
      errors,
      handleSubmit,
      onCancel
    }
  }
}
</script>