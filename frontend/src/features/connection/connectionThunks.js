import { socketClient } from '../../transport/instance';
import { setConnectionStatus } from '../../state/connectionSlice';
import { upsertMessage } from '../../state/messagesSlice';
import { updateUserPresence } from '../../state/presenceSlice';
import { incrementMetric } from '../../state/metricsSlice';
import { ProtocolEvent } from '../../transport/protocol';

let isInitialized = false;

export const initSocket = (token) => (dispatch) => {
    if (isInitialized) return;
    isInitialized = true;

    // Connection Status
    socketClient.on('status', (status) => {
        dispatch(setConnectionStatus(status));
        if (status === 'CONNECTED') {
            dispatch(incrementMetric('socketReconnects'));
        }
    });

    // Incoming Messages
    socketClient.on(ProtocolEvent.MESSAGE_NEW, (msg) => {
        dispatch(upsertMessage(msg));
        dispatch(incrementMetric('messagesReceived'));
    });

    // ACKs (Server confirms receipt)
    socketClient.on(ProtocolEvent.MESSAGE_ACK, (ack) => {
        // Expected: { id, status: 'SENT', ... }
        dispatch(upsertMessage(ack));
        dispatch(incrementMetric('acksReceived'));
    });

    // Delivered/Read updates
    socketClient.on(ProtocolEvent.MESSAGE_DELIVERED, (update) => {
        dispatch(upsertMessage(update));
    });

    socketClient.on(ProtocolEvent.MESSAGE_READ, (update) => {
        dispatch(upsertMessage(update));
    });

    // Presence Updates
    socketClient.on(ProtocolEvent.PRESENCE_UPDATE, (update) => {
        dispatch(updateUserPresence(update));
    });

    socketClient.connect(token);
};

export const disconnectSocket = () => (dispatch) => {
    socketClient.disconnect();
    isInitialized = false;
};
