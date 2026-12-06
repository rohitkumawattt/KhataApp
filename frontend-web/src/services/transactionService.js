import api from './api';

export const transactionService = {
  // Fetch active unsettled transactions
  getAll: async () => {
    const response = await api.get('/transaction');
    return response.data;
  },

  // Fetch top 5 recent unsettled transactions
  getTop: async () => {
    const response = await api.get('/transaction/top');
    return response.data;
  },

  // Fetch dashboard summary totals
  getSummary: async () => {
    const response = await api.get('/transaction/summery');
    return response.data;
  },

  // Fetch settled transactions history
  getSettled: async () => {
    const response = await api.get('/transaction/settled');
    return response.data;
  },

  // Add new transaction entry
  create: async (data) => {
    const response = await api.post('/transaction/add', data);
    return response.data;
  },

  // Mark transaction as settled
  settle: async (transactionId) => {
    const response = await api.put(`/transaction/settled/${transactionId}`);
    return response.data;
  },

  // Update transaction entry
  update: async (transactionId, data) => {
    const response = await api.put(`/transaction/update/${transactionId}`, data);
    return response.data;
  },
};

export default transactionService;
