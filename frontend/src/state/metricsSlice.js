import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    messagesSent: 0,
    messagesReceived: 0,
    acksReceived: 0,
    acksDropped: 0, // Intentionally dropped for demo
    replaysFetched: 0,
    rateLimitHits: 0,
    socketReconnects: 0,
};

const metricsSlice = createSlice({
    name: 'metrics',
    initialState,
    reducers: {
        incrementMetric: (state, action) => {
            const metric = action.payload;
            if (state[metric] !== undefined) {
                state[metric]++;
            }
        },
        resetMetrics: () => initialState,
    },
});

export const { incrementMetric, resetMetrics } = metricsSlice.actions;
export default metricsSlice.reducer;
