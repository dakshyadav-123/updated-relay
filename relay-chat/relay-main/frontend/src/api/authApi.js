/* eslint-disable no-unused-vars */
/**
 * Authentication API Layer
 * Placeholder functions for backend integration
 * Replace Promise.resolve() with actual HTTP calls when backend is ready
 */

/**
 * Login user with credentials
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<{user, token}>}
 */
export async function login(email, password) {
    // TODO: Replace with actual API call
    return Promise.resolve({
        user: { id: 'user_1', name: 'Demo User', email },
        token: 'mock_jwt_token'
    });
}

/**
 * Register new user
 * @param {string} name - User name
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<{user, token}>}
 */
export async function register(name, email, password) {
    // TODO: Replace with actual API call
    return Promise.resolve({
        user: { id: 'user_new', name, email },
        token: 'mock_jwt_token'
    });
}

/**
 * Logout current user
 * @returns {Promise<void>}
 */
export async function logout() {
    // TODO: Replace with actual API call
    return Promise.resolve();
}

/**
 * Verify user token
 * @param {string} token - JWT token
 * @returns {Promise<{user}>}
 */
export async function verifyToken(token) {
    // TODO: Replace with actual API call
    return Promise.resolve({
        user: { id: 'user_1', name: 'Demo User', email: 'demo@example.com' }
    });
}

/**
 * Refresh authentication token
 * @param {string} refreshToken - Refresh token
 * @returns {Promise<{token}>}
 */
export async function refreshToken(refreshToken) {
    // TODO: Replace with actual API call
    return Promise.resolve({
        token: 'new_mock_jwt_token'
    });
}