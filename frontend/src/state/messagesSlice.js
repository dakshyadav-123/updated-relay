import { createSlice } from '@reduxjs/toolkit';
import { mergeMessage } from '../domain/message';

const initialState = {
    items: {}, // Keyed by message.id
};

const messagesSlice = createSlice({
    name: 'messages',
    initialState,
    reducers: {
        upsertMessage: (state, action) => {
            const incoming = action.payload;
            // Safety check for ID
            if (!incoming || !incoming.id) return;

            const existing = state.items[incoming.id];
            if (existing) {
                // Domain rule: Idempotent merge with forward-only transition
                state.items[incoming.id] = mergeMessage(existing, incoming);
            } else {
                state.items[incoming.id] = incoming;
            }
        },
        upsertMessages: (state, action) => {
            const messages = action.payload;
            if (!Array.isArray(messages)) return;

            messages.forEach(incoming => {
                if (!incoming || !incoming.id) return;
                const existing = state.items[incoming.id];
                if (existing) {
                    state.items[incoming.id] = mergeMessage(existing, incoming);
                } else {
                    state.items[incoming.id] = incoming;
                }
            });
        },
    },
});

export const { upsertMessage, upsertMessages } = messagesSlice.actions;
export default messagesSlice.reducer;
