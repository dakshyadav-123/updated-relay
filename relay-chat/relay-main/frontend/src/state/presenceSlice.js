import { createSlice } from '@reduxjs/toolkit';
import { PresenceStatus } from '../domain/types';

const initialState = {
    users: {}, // userId -> PresenceStatus
    selfStatus: PresenceStatus.ONLINE,
};

const presenceSlice = createSlice({
    name: 'presence',
    initialState,
    reducers: {
        updateUserPresence: (state, action) => {
            const { userId, status } = action.payload;
            if (userId && status) {
                state.users[userId] = status;
            }
        },
        setSelfStatus: (state, action) => {
            state.selfStatus = action.payload;
        },
        updateBatchPresence: (state, action) => {
            const updates = action.payload; // Record<userId, status>
            Object.keys(updates).forEach(userId => {
                state.users[userId] = updates[userId];
            });
        }
    },
});

export const { updateUserPresence, setSelfStatus, updateBatchPresence } = presenceSlice.actions;
export default presenceSlice.reducer;
