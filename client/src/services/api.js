import axios from 'axios';

const API_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth endpoints
export const login = (credentials) => api.post('/login', credentials);
export const register = (userData) => api.post('/register', userData);
export const logout = () => api.post('/logout');

// User endpoints
export const getUsers = () => api.get('/users');
export const getUser = (id) => api.get(`/users/${id}`);
export const createUser = (userData) => api.post('/users', userData);
export const updateUser = (id, userData) => api.put(`/users/${id}`, userData);
export const deleteUser = (id) => api.delete(`/users/${id}`);

// Shelf endpoints
export const getShelves = (userId) => api.get(`/users/${userId}/shelves`);
export const getShelf = (id) => api.get(`/shelves/${id}`);
export const createShelf = (userId, shelfData) => api.post(`/users/${userId}/shelves`, shelfData);
export const updateShelf = (id, shelfData) => api.put(`/shelves/${id}`, shelfData);
export const deleteShelf = (id) => api.delete(`/shelves/${id}`);

// Book endpoints
export const getBooks = (shelfId) => api.get(`/shelves/${shelfId}/books`);
export const getBook = (id) => api.get(`/books/${id}`);
export const createBook = (shelfId, bookData) => api.post(`/shelves/${shelfId}/books`, bookData);
export const updateBook = (id, bookData) => api.put(`/books/${id}`, bookData);
export const deleteBook = (id) => api.delete(`/books/${id}`);

// Comment endpoints
export const getComments = (bookId) => api.get(`/books/${bookId}/comments`);
export const addComment = (bookId, commentData) => api.post(`/books/${bookId}/comments`, commentData);
export const deleteComment = (id) => api.delete(`/comments/${id}`);

// Rating endpoints
export const getRatings = (bookId) => api.get(`/books/${bookId}/ratings`);
export const addRating = (bookId, ratingData) => api.post(`/books/${bookId}/ratings`, ratingData);
export const deleteRating = (id) => api.delete(`/ratings/${id}`);

// Explore endpoint
export const explore = () => api.get('/explore');

// Admin endpoints
export const adminDashboard = () => api.get('/admin/dashboard');

export default api;