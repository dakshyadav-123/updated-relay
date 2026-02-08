import { configureStore } from '@reduxjs/toolkit';
import messagesReducer from './messagesSlice';
import presenceReducer from './presenceSlice';
import connectionReducer from './connectionSlice';
import metricsReducer from './metricsSlice';

export const store = configureStore({
    reducer: {
        messages: messagesReducer,
        presence: presenceReducer,
        connection: connectionReducer,
        metrics: metricsReducer,
    },
});
