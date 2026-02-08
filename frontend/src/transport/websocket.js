import { SESSION_CONFIG } from '../domain/session';

/**
 * Native WebSocket Transport Layer.
 * Handles: Connection, Reconnection, Parsing, Emitting.
 * NO UI LOGIC. NO REDUX IMPORT.
 */
export class WebSocketClient {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
        this.socket = null;
        this.listeners = new Map();
        this.isConnected = false;
        this.shouldReconnect = true;
        this.reconnectAttempts = 0;
        this.connectUrl = '';
    }

    on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, new Set());
        }
        this.listeners.get(event).add(callback);
        return () => this.off(event, callback);
    }

    off(event, callback) {
        if (this.listeners.has(event)) {
            this.listeners.get(event).delete(callback);
        }
    }

    emit(event, payload) {
        const callbacks = this.listeners.get(event);
        if (callbacks) {
            callbacks.forEach(cb => cb(payload));
        }
    }

    connect(token) {
        this.shouldReconnect = true;

        const url = new URL(this.baseUrl);
        if (token) url.searchParams.set('token', token);
        this.connectUrl = url.toString();

        this._connect();
    }

    _connect() {
        if (this.socket && (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING)) {
            return;
        }

        try {
            this.socket = new WebSocket(this.connectUrl);
        } catch (e) {
            console.error('[WS] Connection creation failed', e);
            this.scheduleReconnect();
            return;
        }

        this.socket.onopen = () => {
            console.log('[WS] Connected');
            this.isConnected = true;
            this.reconnectAttempts = 0;
            this.emit('status', 'CONNECTED');
        };

        this.socket.onclose = (event) => {
            console.log(`[WS] Disconnected: ${event.code} ${event.reason}`);
            this.isConnected = false;
            this.emit('status', 'DISCONNECTED');
            if (this.shouldReconnect) {
                this.scheduleReconnect();
            }
        };

        this.socket.onerror = (error) => {
            console.error('[WS] Error:', error);
        };

        this.socket.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                if (data.type && data.payload) {
                    this.emit(data.type, data.payload);
                } else {
                    console.warn('[WS] Malformed message:', data);
                }
            } catch (err) {
                console.error('[WS] JSON Parse error:', err);
            }
        };
    }

    disconnect() {
        this.shouldReconnect = false;
        if (this.socket) {
            this.socket.close();
            this.socket = null;
        }
    }

    send(type, payload) {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify({ type, payload }));
            return true;
        } else {
            console.warn('[WS] Cannot send, not connected');
            return false;
        }
    }

    scheduleReconnect() {
        if (this.reconnectAttempts >= SESSION_CONFIG.MAX_RECONNECT_ATTEMPTS) {
            console.error('[WS] Max reconnect attempts reached');
            this.emit('status', 'FAILED');
            return;
        }

        const delay = Math.min(
            SESSION_CONFIG.BACKOFF_BASE_MS * Math.pow(2, this.reconnectAttempts),
            30000
        );

        console.log(`[WS] Reconnecting in ${delay}ms...`);
        this.reconnectAttempts++;
        this.emit('status', 'RECONNECTING');

        setTimeout(() => {
            if (this.shouldReconnect) {
                this._connect();
            }
        }, delay);
    }
}
