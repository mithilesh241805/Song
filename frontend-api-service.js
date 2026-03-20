// frontend/services/api.js
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor to include token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('somkng_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor to handle token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const token = localStorage.getItem('somkng_token');
        if (token) {
          const response = await apiClient.post('/auth/refresh', { token });
          const newToken = response.data.token;
          localStorage.setItem('somkng_token', newToken);

          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        localStorage.removeItem('somkng_token');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// ==================== AUTH ENDPOINTS ====================

export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  refreshToken: (token) => apiClient.post('/auth/refresh', { token }),
  verifyToken: () => apiClient.post('/auth/verify')
};

// ==================== MUSIC ENDPOINTS ====================

export const musicAPI = {
  getAllSongs: (page = 1, limit = 10) =>
    apiClient.get('/music', { params: { page, limit } }),
  getSongById: (id) => apiClient.get(`/music/${id}`),
  getTrendingSongs: (limit = 20) =>
    apiClient.get('/music/trending', { params: { limit } }),
  searchSongs: (query, type) =>
    apiClient.get('/music/search', { params: { q: query, type } }),
  createSong: (data) => apiClient.post('/music', data),
  updateSong: (id, data) => apiClient.put(`/music/${id}`, data),
  deleteSong: (id) => apiClient.delete(`/music/${id}`),
  recordStream: (id) => apiClient.post(`/music/${id}/stream`)
};

// ==================== PLAYLIST ENDPOINTS ====================

export const playlistAPI = {
  getAllPlaylists: (page = 1, limit = 10) =>
    apiClient.get('/playlists', { params: { page, limit } }),
  getPlaylistById: (id) => apiClient.get(`/playlists/${id}`),
  createPlaylist: (data) => apiClient.post('/playlists', data),
  updatePlaylist: (id, data) => apiClient.put(`/playlists/${id}`, data),
  deletePlaylist: (id) => apiClient.delete(`/playlists/${id}`),
  addSongToPlaylist: (playlistId, songId) =>
    apiClient.post(`/playlists/${playlistId}/songs`, { songId }),
  removeSongFromPlaylist: (playlistId, songId) =>
    apiClient.delete(`/playlists/${playlistId}/songs/${songId}`)
};

// ==================== USER ENDPOINTS ====================

export const userAPI = {
  getProfile: () => apiClient.get('/user/profile'),
  updateProfile: (data) => apiClient.put('/user/profile', data),
  getLibrary: (page = 1, limit = 10) =>
    apiClient.get('/user/library', { params: { page, limit } }),
  addToLibrary: (songId) =>
    apiClient.post(`/user/library/${songId}`),
  removeFromLibrary: (songId) =>
    apiClient.delete(`/user/library/${songId}`),
  followUser: (userId) =>
    apiClient.post(`/user/follow/${userId}`),
  unfollowUser: (userId) =>
    apiClient.delete(`/user/follow/${userId}`)
};

// ==================== UTILITY FUNCTIONS ====================

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('somkng_token', token);
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    localStorage.removeItem('somkng_token');
    delete apiClient.defaults.headers.common['Authorization'];
  }
};

export const getAuthToken = () => localStorage.getItem('somkng_token');

export const clearAuth = () => {
  localStorage.removeItem('somkng_token');
  delete apiClient.defaults.headers.common['Authorization'];
};

export default apiClient;
