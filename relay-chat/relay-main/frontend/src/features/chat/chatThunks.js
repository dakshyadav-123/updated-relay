import { createAsyncThunk } from '@reduxjs/toolkit';
import { socketClient } from '../../transport/instance';
import { ProtocolEvent } from '../../transport/protocol';
import { createLocalMessage } from '../../domain/message';
import { upsertMessage, upsertMessages } from '../../state/messagesSlice';
import { incrementMetric } from '../../state/metricsSlice';
import { httpApi } from '../../transport/http';

export const fetchHistory = createAsyncThunk(
    'chat/fetchHistory',
    async (roomId, { dispatch }) => {
        try {
            const response = await httpApi.getHistory(roomId);
            if (Array.isArray(response.data)) {
                dispatch(upsertMessages(response.data));
            }
        } catch (err) {
            console.error('Failed to fetch history', err);
        }
    }
);

export const sendMessage = createAsyncThunk(
    'chat/sendMessage',
    async ({ content, roomId }, { dispatch }) => {
        // TODO: Get real user ID from state
        const userId = 'user_me';

        const message = createLocalMessage(content, roomId, userId);

        // 1. Optimistic Update
        dispatch(upsertMessage(message));

        // 2. Network Send
        const success = socketClient.send(ProtocolEvent.SEND_MESSAGE, message);

        if (success) {
            dispatch(incrementMetric('messagesSent'));
        } else {
            // Immediate failure (e.g. disconnected)
            dispatch(upsertMessage({ ...message, status: 'FAILED' }));
        }
    }
);
