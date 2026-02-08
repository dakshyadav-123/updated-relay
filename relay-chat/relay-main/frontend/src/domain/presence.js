import { PresenceStatus, PresencePriority } from './types';

/**
 * Aggregates multiple presence states for a user (e.g. from multiple devices).
 * Returns the "highest" availability status.
 * @param {PresenceStatus[]} states 
 * @returns {PresenceStatus}
 */
export const aggregatePresence = (states) => {
    if (!states || states.length === 0) return PresenceStatus.OFFLINE;

    return states.reduce((highest, current) => {
        const currentPri = PresencePriority[current] || 0;
        const highestPri = PresencePriority[highest] || 0;
        return currentPri > highestPri ? current : highest;
    }, PresenceStatus.OFFLINE);
};
