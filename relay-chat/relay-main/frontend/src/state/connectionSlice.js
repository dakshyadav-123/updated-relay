import { createSlice } from '@reduxjs/toolkit';
import { ConnectionState } from '../domain/types';

const connectionSlice = createSlice({
    name: 'connection',
    initialState: {
        status: ConnectionState.DISCONNECTED,
        lastConnectedAt: null,
    },
    reducers: {
        setConnectionStatus: (state, action) => {
            state.status = action.payload;
            if (action.payload === ConnectionState.CONNECTED) {
                state.lastConnectedAt = new Date().toISOString();
            }
        },
    },
});

export const { setConnectionStatus } = connectionSlice.actions;
export default connectionSlice.reducer;
