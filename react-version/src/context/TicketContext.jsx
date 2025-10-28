import React, { createContext, useState, useContext, useEffect } from 'react';

const TicketContext = createContext();

export const useTickets = () => {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error('useTickets must be used within a TicketProvider');
  }
  return context;
};

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load tickets from localStorage on component mount
  useEffect(() => {
    const savedTickets = localStorage.getItem('ticketapp_tickets');
    if (savedTickets) {
      setTickets(JSON.parse(savedTickets));
    }
    setLoading(false);
  }, []);

  // Save tickets to localStorage whenever tickets change
  useEffect(() => {
    localStorage.setItem('ticketapp_tickets', JSON.stringify(tickets));
  }, [tickets]);

  const createTicket = (ticketData) => {
    const newTicket = {
      id: Date.now().toString(),
      title: ticketData.title,
      description: ticketData.description || '',
      status: ticketData.status,
      priority: ticketData.priority || 'medium',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setTickets(prev => [newTicket, ...prev]);
    return newTicket;
  };

  const updateTicket = (id, ticketData) => {
    setTickets(prev => prev.map(ticket => 
      ticket.id === id 
        ? { ...ticket, ...ticketData, updatedAt: new Date().toISOString() }
        : ticket
    ));
  };

  const deleteTicket = (id) => {
    setTickets(prev => prev.filter(ticket => ticket.id !== id));
  };

  const getTicketStats = () => {
    const total = tickets.length;
    const open = tickets.filter(t => t.status === 'open').length;
    const inProgress = tickets.filter(t => t.status === 'in_progress').length;
    const closed = tickets.filter(t => t.status === 'closed').length;

    return { total, open, inProgress, closed };
  };

  const value = {
    tickets,
    loading,
    createTicket,
    updateTicket,
    deleteTicket,
    getTicketStats
  };

  return (
    <TicketContext.Provider value={value}>
      {children}
    </TicketContext.Provider>
  );
};