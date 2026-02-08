import axios from 'axios';

/**
 * HTTP Transport Layer.
 * Wraps Axios for standard API calls.
 */

const client = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
    timeout: 10000,
});

let authToken = null;

export const setHttpAuthToken = (token) => {
    authToken = token;
};

client.interceptors.request.use((config) => {
    if (authToken) {
        config.headers.Authorization = `Bearer ${authToken}`;
    }
    return config;
});

// API Methods
export const httpApi = {
    getHistory: (roomId, beforeId, limit = 50) =>
        client.get(`/rooms/${roomId}/history`, { params: { beforeId, limit } }),

    getReplay: (afterId) =>
        client.get(`/sync/replay`, { params: { afterId } }),

    login: (credentials) =>
        client.post(`/auth/login`, credentials),
};
