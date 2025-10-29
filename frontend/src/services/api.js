import axios from 'axios';

const API_BASE_URL = '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Authentication API
export const authAPI = {
  login: (username, password) => 
    api.post('/auth/login', { username, password }),
  
  register: (userData) => 
    api.post('/auth/register', userData),
  
  getCurrentUser: () => 
    api.get('/auth/user'),
};

// Product API
export const productAPI = {
  getAllProducts: () => 
    api.get('/products'),
  
  getAvailableProducts: () => 
    api.get('/products/available'),
  
  getFeaturedProducts: () => 
    api.get('/products/featured'),
  
  getProductById: (id) => 
    api.get(`/products/${id}`),
  
  getProductsByCategory: (categoryId) => 
    api.get(`/products/category/${categoryId}`),
  
  searchProducts: (query) => 
    api.get(`/products/search?query=${encodeURIComponent(query)}`),
  
  // Admin endpoints
  createProduct: (product) => 
    api.post('/products', product),
  
  updateProduct: (id, product) => 
    api.put(`/products/${id}`, product),
  
  deleteProduct: (id) => 
    api.delete(`/products/${id}`),
};

// Category API
export const categoryAPI = {
  getAllCategories: () => 
    api.get('/categories'),
  
  getActiveCategories: () => 
    api.get('/categories/active'),
  
  getCategoriesWithProducts: () => 
    api.get('/categories/with-products'),
  
  getCategoryById: (id) => 
    api.get(`/categories/${id}`),
  
  // Admin endpoints
  createCategory: (category) => 
    api.post('/categories', category),
  
  updateCategory: (id, category) => 
    api.put(`/categories/${id}`, category),
  
  deleteCategory: (id) => 
    api.delete(`/categories/${id}`),
};

// Order API
export const orderAPI = {
  createOrder: (orderData) => 
    api.post('/orders', orderData),
  
  getUserOrders: () => 
    api.get('/orders/user'),
  
  getOrderById: (id) => 
    api.get(`/orders/${id}`),
  
  updateOrderStatus: (id, status) => 
    api.put(`/orders/${id}/status`, { status }),
  
  cancelOrder: (id) => 
    api.put(`/orders/${id}/cancel`),
};

export default api;