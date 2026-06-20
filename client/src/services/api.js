import axios from 'axios';

// Create a reusable Axios instance with base URL from environment variable
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - attach JWT token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle global errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong. Please try again.';
    return Promise.reject(new Error(message));
  }
);

// ===== Auth API Methods =====
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile'),
};

// ===== Complaint API Methods =====
export const complaintAPI = {
  // Submit a new complaint (multipart for image upload)
  create: (formData) =>
    api.post('/complaints', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  // Get all complaints with optional filters (Admin view)
  getAll: (params = {}) => api.get('/complaints', { params }),

  // Get current logged-in user's complaints
  getMyComplaints: (params = {}) => api.get('/complaints/my', { params }),

  // Get a single complaint
  getById: (id) => api.get(`/complaints/${id}`),

  // Update a complaint (e.g., status change)
  update: (id, data) => api.put(`/complaints/${id}`, data),

  // Delete a complaint
  delete: (id) => api.delete(`/complaints/${id}`),

  // Get dashboard statistics
  getStats: () => api.get('/complaints/stats'),
};

export default api;
