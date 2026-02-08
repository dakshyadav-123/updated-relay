import { MessageStatus } from './types';

/**
 * Creates an optimistic local message.
 * @param {string} content 
 * @param {string} roomId 
 * @param {string} userId 
 * @returns {object} Message object
 */
export const createLocalMessage = (content, roomId, userId) => {
    const now = new Date().toISOString();
    return {
        id: crypto.randomUUID(), // Temporary local ID. 
        // In a real system, you might send this as `clientId` for idempotency.
        clientId: crypto.randomUUID(),
        content,
        roomId,
        senderId: userId,
        status: MessageStatus.PENDING,
        createdAt: now,
        updatedAt: now,
    };
};

const STATUS_RANK = {
    [MessageStatus.FAILED]: -1, // Special case
    [MessageStatus.PENDING]: 0,
    [MessageStatus.SENT]: 1,
    [MessageStatus.DELIVERED]: 2,
    [MessageStatus.READ]: 3,
};

/**
 * Determines if a state transition is valid (forward only).
 * @param {MessageStatus} currentStatus 
 * @param {MessageStatus} newStatus 
 * @returns {boolean}
 */
export const isValidTransition = (currentStatus, newStatus) => {
    if (currentStatus === newStatus) return false;

    // Allow any transition FROM Failed (retry)
    if (currentStatus === MessageStatus.FAILED) return true;

    // Allow transition TO Failed from Pending/Sent?
    if (newStatus === MessageStatus.FAILED) {
        return currentStatus === MessageStatus.PENDING || currentStatus === MessageStatus.SENT;
    }

    const currentRank = STATUS_RANK[currentStatus] ?? 0;
    const newRank = STATUS_RANK[newStatus] ?? 0;

    return newRank > currentRank;
};

/**
 * Merges an incoming message update into the current message state, 
 * preserving the most advanced state.
 * @param {object} currentMessage 
 * @param {object} incomingMessage 
 * @returns {object} The merged message
 */
export const mergeMessage = (currentMessage, incomingMessage) => {
    // If ids don't match (and not mapping via clientId), throw or return current?
    // Assuming caller matches them.

    const merged = { ...currentMessage, ...incomingMessage };

    // Resolve status conflict
    if (currentMessage.status && incomingMessage.status) {
        if (!isValidTransition(currentMessage.status, incomingMessage.status)) {
            // If transition is invalid (regression), keep the current status
            // UNLESS the incoming message has a newer updatedAt? 
            // Domain rule: State machine wins over timestamp for status.
            merged.status = currentMessage.status;
        }
    }

    return merged;
};
