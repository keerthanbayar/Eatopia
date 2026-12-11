// customer/src/utils/auth.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Token management
export const getToken = () => {
    return localStorage.getItem('token');
};

export const setToken = (token) => {
    localStorage.setItem('token', token);
    // Set default authorization header for all axios requests
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
};

export const removeToken = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete axios.defaults.headers.common['Authorization'];
};

export const getUser = () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

export const setUser = (user) => {
    localStorage.setItem('user', JSON.stringify(user));
};

// Check if user is authenticated
export const isAuthenticated = () => {
    const token = getToken();
    const user = getUser();
    return !!(token && user);
};

// Check if user has required role
export const hasRole = (requiredRole) => {
    const user = getUser();
    return user && user.role === requiredRole;
};

// Initialize auth state on app start
export const initAuth = () => {
    const token = getToken();
    if (token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
};

// API calls
export const authAPI = {
    login: async (credentials) => {
        try {
            const response = await axios.post(`${API_BASE_URL}/auth/login`, credentials);
            const { token, user } = response.data;
            
            setToken(token);
            setUser(user);
            
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    logout: async () => {
        try {
            await axios.post(`${API_BASE_URL}/auth/logout`);
            removeToken();
        } catch (error) {
            // Even if API call fails, clear local storage
            removeToken();
            throw error;
        }
    },

    getProfile: async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/auth/profile`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    register: async (userData) => {
        try {
            const response = await axios.post(`${API_BASE_URL}/auth/register`, userData);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};