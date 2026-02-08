/**
 * Session verification and limits.
 */

export const SESSION_CONFIG = {
    HEARTBEAT_INTERVAL_MS: 30000,
    CONNECTION_TIMEOUT_MS: 5000,
    MAX_RECONNECT_ATTEMPTS: 5,
    BACKOFF_BASE_MS: 1000,
};

export const isSessionValid = (session) => {
    if (!session) return false;
    if (!session.token) return false;
    if (session.expiresAt && new Date(session.expiresAt) < new Date()) return false;
    return true;
};
