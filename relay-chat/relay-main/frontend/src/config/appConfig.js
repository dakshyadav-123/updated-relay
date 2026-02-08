/**
 * Application Configuration
 * Central config for API URLs, feature flags, and app settings
 */

// API Configuration
export const API_CONFIG = {
    // Base URL for REST API
    // TODO: Replace with actual backend URL when ready
    BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
    
    // WebSocket URL for real-time communication
    // TODO: Replace with actual WebSocket URL when ready
    WS_URL: import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws',
    
    // API timeout in milliseconds
    TIMEOUT: 30000,
    
    // API version
    VERSION: 'v1'
};

// Feature Flags
export const FEATURES = {
    // Enable/disable typing indicators
    TYPING_INDICATORS: true,
    
    // Enable/disable message reactions
    MESSAGE_REACTIONS: false,
    
    // Enable/disable file uploads
    FILE_UPLOADS: false,
    
    // Enable/disable voice messages
    VOICE_MESSAGES: false,
    
    // Enable/disable read receipts
    READ_RECEIPTS: true
};

// App Settings
export const APP_SETTINGS = {
    // App name
    APP_NAME: 'Relay Chat',
    
    // Max message length
    MAX_MESSAGE_LENGTH: 5000,
    
    // Messages per page for pagination
    MESSAGES_PER_PAGE: 50,
    
    // Reconnection settings
    RECONNECT_ATTEMPTS: 5,
    RECONNECT_DELAY: 3000,
    
    // UI settings
    THEME: 'light', // 'light' | 'dark' | 'auto'
    DATE_FORMAT: 'MMM d, yyyy',
    TIME_FORMAT: 'h:mm a'
};

// Storage Keys
export const STORAGE_KEYS = {
    AUTH_TOKEN: 'relay_auth_token',
    REFRESH_TOKEN: 'relay_refresh_token',
    USER_PREFERENCES: 'relay_user_prefs',
    THEME: 'relay_theme'
};

export default {
    API_CONFIG,
    FEATURES,
    APP_SETTINGS,
    STORAGE_KEYS
};