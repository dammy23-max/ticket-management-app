import React, { useState } from 'react';
import { useTickets } from '../context/TicketContext';
import TicketForm from '../components/TicketForm';

const TicketManagement = () => {
  const { tickets, createTicket, updateTicket, deleteTicket } = useTickets();
  const [showForm, setShowForm] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleCreateTicket = (ticketData) => {
    createTicket(ticketData);
    setShowForm(false);
  };

  const handleEditTicket = (ticketData) => {
    updateTicket(editingTicket.id, ticketData);
    setEditingTicket(null);
  };

  const handleDeleteTicket = (id) => {
    deleteTicket(id);
    setDeleteConfirm(null);
  };

  const openEditForm = (ticket) => {
    setEditingTicket(ticket);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingTicket(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getPriorityBadge = (priority) => {
    const priorityClasses = {
      low: 'priority-low',
      medium: 'priority-medium',
      high: 'priority-high'
    };
    
    return (
      <span className={`priority ${priorityClasses[priority]}`}>
        {priority}
      </span>
    );
  };

  return (
    <div className="ticket-management">
      <header className="page-header">
        <div className="container">
          <h1>Ticket Management</h1>
          <button 
            onClick={() => setShowForm(true)}
            className="btn btn-primary"
          >
            Create New Ticket
          </button>
        </div>
      </header>

      <div className="container">
        <div className="tickets-list">
          {tickets.length === 0 ? (
            <div className="empty-state">
              <p>No tickets yet. Create your first ticket!</p>
            </div>
          ) : (
            tickets.map(ticket => (
              <div key={ticket.id} className="ticket-card">
                <div className="ticket-info">
                  <h3>{ticket.title}</h3>
                  <p>{ticket.description || 'No description provided'}</p>
                  <div className="ticket-meta">
                    <span className={`status status-${ticket.status}`}>
                      {ticket.status.replace('_', ' ')}
                    </span>
                    {getPriorityBadge(ticket.priority)}
                    <span className="date">Created: {formatDate(ticket.createdAt)}</span>
                  </div>
                </div>
                <div className="ticket-actions">
                  <button 
                    onClick={() => openEditForm(ticket)}
                    className="btn btn-secondary btn-sm"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => setDeleteConfirm(ticket.id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Create Ticket Form */}
      <TicketForm
        isOpen={showForm}
        onSave={handleCreateTicket}
        onCancel={closeForm}
      />

      {/* Edit Ticket Form */}
      <TicketForm
        isOpen={!!editingTicket}
        ticket={editingTicket}
        onSave={handleEditTicket}
        onCancel={closeForm}
      />

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Confirm Delete</h2>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to delete this ticket? This action cannot be undone.</p>
            </div>
            <div className="form-actions">
              <button 
                onClick={() => setDeleteConfirm(null)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button 
                onClick={() => handleDeleteTicket(deleteConfirm)}
                className="btn btn-danger"
              >
                Delete Ticket
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketManagement;