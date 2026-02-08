import { WebSocketClient } from './websocket';

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8080'; // Default to 8080 usually for local servers
export const socketClient = new WebSocketClient(WS_URL);
