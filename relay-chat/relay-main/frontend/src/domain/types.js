/**
 * DOMAIN LAYER
 * Pure business logic constants and types.
 * NO UI, NO REDUX, NO NETWORK imports allowed.
 */

export const MessageStatus = {
    PENDING: 'PENDING',     // Optimistic local state, not yet acked by server
    SENT: 'SENT',           // Server acked receipt (saved to DB)
    DELIVERED: 'DELIVERED', // Recipient client acked receipt
    READ: 'READ',           // Recipient read the message
    FAILED: 'FAILED',       // Terminal failure state
};

export const PresenceStatus = {
    ONLINE: 'ONLINE',
    IDLE: 'IDLE',
    OFFLINE: 'OFFLINE',
};

export const ConnectionState = {
    DISCONNECTED: 'DISCONNECTED',
    CONNECTING: 'CONNECTING',
    CONNECTED: 'CONNECTED',
    RECONNECTING: 'RECONNECTING',
};

// Priority order for presence (e.g. if multiple devices, which one wins?)
// Higher value = higher priority to display
export const PresencePriority = {
    [PresenceStatus.ONLINE]: 3,
    [PresenceStatus.IDLE]: 2,
    [PresenceStatus.OFFLINE]: 1,
};

export const MessageType = {
    TEXT: 'TEXT',
    IMAGE: 'IMAGE',
    SYSTEM: 'SYSTEM',
};
