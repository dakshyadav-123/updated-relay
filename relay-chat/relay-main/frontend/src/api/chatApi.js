/* eslint-disable no-unused-vars */
/**
 * Chat API Layer
 * Placeholder functions for backend integration
 * Replace Promise.resolve() with actual HTTP calls when backend is ready
 */

/**
 * Fetch all chats/rooms for current user
 * @returns {Promise<Array<Chat>>}
 */
export async function fetchChats() {
    // TODO: Replace with actual API call
    return Promise.resolve([
        {
            id: 'general',
            name: 'General Chat',
            lastMessage: 'Welcome to the global chat room...',
            timestamp: new Date().toISOString(),
            unreadCount: 3,
            isOnline: true,
            isTyping: false
        }
    ]);
}

/**
 * Fetch message history for a specific room
 * @param {string} roomId - Room ID
 * @param {number} limit - Number of messages to fetch
 * @param {string} before - Cursor for pagination
 * @returns {Promise<Array<Message>>}
 */
export async function fetchMessages(roomId, limit = 50, before = null) {
    // TODO: Replace with actual API call
    return Promise.resolve([]);
}

/**
 * Send a new message to a room
 * @param {string} roomId - Room ID
 * @param {string} content - Message content
 * @returns {Promise<Message>}
 */
export async function sendMessage(roomId, content) {
    // TODO: Replace with actual API call
    return Promise.resolve({
        id: `msg_${Date.now()}`,
        roomId,
        content,
        senderId: 'user_me',
        createdAt: new Date().toISOString(),
        status: 'sent'
    });
}

/**
 * Edit an existing message
 * @param {string} messageId - Message ID
 * @param {string} newContent - New message content
 * @returns {Promise<Message>}
 */
export async function editMessage(messageId, newContent) {
    // TODO: Replace with actual API call
    return Promise.resolve({
        id: messageId,
        content: newContent,
        edited: true,
        editedAt: new Date().toISOString()
    });
}

/**
 * Delete a message
 * @param {string} messageId - Message ID
 * @returns {Promise<void>}
 */
export async function deleteMessage(messageId) {
    // TODO: Replace with actual API call
    return Promise.resolve();
}

/**
 * Report a message
 * @param {string} messageId - Message ID
 * @param {string} reason - Report reason
 * @returns {Promise<void>}
 */
export async function reportMessage(messageId, reason) {
    // TODO: Replace with actual API call
    return Promise.resolve();
}

/**
 * Mark messages as read
 * @param {string} roomId - Room ID
 * @param {Array<string>} messageIds - Array of message IDs
 * @returns {Promise<void>}
 */
export async function markMessagesAsRead(roomId, messageIds) {
    // TODO: Replace with actual API call
    return Promise.resolve();
}