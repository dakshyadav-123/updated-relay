/**
 * Central API Export
 * Import all API functions from a single location
 */

export * as authApi from './authApi';
export * as chatApi from './chatApi';
export * as userApi from './userApi';

// Re-export for convenience
export { login, register, logout, verifyToken, refreshToken } from './authApi';
export { fetchChats, fetchMessages, sendMessage, editMessage, deleteMessage, reportMessage, markMessagesAsRead } from './chatApi';
export { fetchCurrentUser, updateProfile, fetchOnlineUsers, searchUsers, fetchUserById } from './userApi';
