import api from './api';

export const personService = {
  // Fetch all persons / customers for current merchant
  getAll: async (params = {}) => {
    const response = await api.get('/persons', { params });
    return response.data;
  },

  // Get single person details by ID
  getById: async (personId) => {
    const response = await api.get(`/persons/${personId}`);
    return response.data;
  },

  // Add new customer / person
  create: async (data) => {
    if (data instanceof FormData) {
      const response = await api.post('/persons/add', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    }
    const response = await api.post('/persons/add', data);
    return response.data;
  },

  // Update customer / person
  update: async (personId, data) => {
    if (data instanceof FormData) {
      const response = await api.put(`/persons/update/${personId}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    }
    const response = await api.put(`/persons/update/${personId}`, data);
    return response.data;
  },

  // Delete customer / person and linked transactions
  delete: async (personId) => {
    const response = await api.delete(`/persons/delete/${personId}`);
    return response.data;
  },
};

export default personService;
