/**
 * Protocol Definitions
 * Shared event names and constants for the transport layer.
 */

export const ProtocolEvent = {
    // Outbound (Client -> Server)
    SEND_MESSAGE: 'SEND_MESSAGE',
    SEND_ACK: 'SEND_ACK',
    UPDATE_PRESENCE: 'UPDATE_PRESENCE',
    TYPING_START: 'TYPING_START',
    TYPING_STOP: 'TYPING_STOP',
    JOIN_ROOM: 'JOIN_ROOM',
    LEAVE_ROOM: 'LEAVE_ROOM',

    // Inbound (Server -> Client)
    MESSAGE_NEW: 'MESSAGE_NEW',
    MESSAGE_ACK: 'MESSAGE_ACK', // Server confirms receipt
    MESSAGE_DELIVERED: 'MESSAGE_DELIVERED', // Peer confirms receipt
    MESSAGE_READ: 'MESSAGE_READ', // Peer confirms read
    PRESENCE_UPDATE: 'PRESENCE_UPDATE',
    TYPING_UPDATE: 'TYPING_UPDATE',
    ERROR: 'ERROR',
};

// Error codes
export const ErrorCode = {
    RATE_LIMITED: 'RATE_LIMITED',
    UNAUTHORIZED: 'UNAUTHORIZED',
    MALFORMED: 'MALFORMED',
};
