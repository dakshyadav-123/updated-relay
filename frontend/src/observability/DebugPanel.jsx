import { useSelector, useDispatch } from 'react-redux';
import { disconnectSocket, initSocket } from '../features/connection/connectionThunks';
import { ConnectionState } from '../domain/types';
import { cn } from '../lib/utils'; // Use cn

export const DebugPanel = () => {
    const metrics = useSelector((state) => state.metrics);
    const connection = useSelector((state) => state.connection);
    const messages = useSelector((state) => state.messages.items);
    const dispatch = useDispatch();

    const msgCount = Object.keys(messages).length;
    // Get last 5 messages for timeline
    const recentMessages = Object.values(messages)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

    return (
        <div className="p-5 space-y-6 font-mono text-xs h-full overflow-y-auto w-full bg-card text-card-foreground">
            <div className="space-y-2">
                <h3 className="font-bold text-primary text-sm tracking-widest border-b border-border pb-2">
                    SYSTEM INTERNALS
                </h3>
            </div>

            {/* Connection Control */}
            <section className="space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">STATUS</span>
                    <span className={cn(
                        "px-2 py-1 rounded text-[10px] font-bold",
                        connection.status === ConnectionState.CONNECTED ? 'bg-green-500/20 text-green-600' :
                            connection.status === ConnectionState.CONNECTING ? 'bg-yellow-500/20 text-yellow-600' :
                                'bg-red-500/20 text-red-600'
                    )}>
                        {connection.status}
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    <button
                        onClick={() => dispatch(initSocket('debug_token'))}
                        disabled={connection.status === ConnectionState.CONNECTED}
                        className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 py-2 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        CONNECT
                    </button>
                    <button
                        onClick={() => dispatch(disconnectSocket())}
                        disabled={connection.status === ConnectionState.DISCONNECTED}
                        className="bg-destructive/10 hover:bg-destructive/20 text-destructive border border-destructive/20 py-2 rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        KILL SOCKET
                    </button>
                </div>
            </section>

            {/* Metrics */}
            <section className="space-y-2">
                <h4 className="text-muted-foreground font-semibold border-b border-border pb-1">METRICS</h4>
                <div className="space-y-1 text-foreground/80">
                    <MetricRow label="Sent" value={metrics.messagesSent} />
                    <MetricRow label="Ack Received" value={metrics.acksReceived} />
                    <MetricRow label="Delivered" value={metrics.messagesReceived} />
                    <MetricRow label="Reconnects" value={metrics.socketReconnects} />
                    <MetricRow label="Total Msgs" value={msgCount} />
                </div>
            </section>

            {/* Message Timeline */}
            <section className="space-y-2">
                <h4 className="text-muted-foreground font-semibold border-b border-border pb-1">STATE TIMELINE</h4>
                <div className="space-y-2">
                    {recentMessages.map((m) => (
                        <div key={m.id} className="flex flex-col bg-muted/30 p-2 rounded border border-border">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[10px] text-muted-foreground truncate w-16">{m.id.slice(0, 8)}</span>
                                <span className={`text-[10px] ${getStatusColor(m.status)}`}>{m.status}</span>
                            </div>
                            <p className="text-foreground truncate">{m.content}</p>
                        </div>
                    ))}
                    {recentMessages.length === 0 && <span className="text-muted-foreground italic">No messages</span>}
                </div>
            </section>
        </div>
    );
};

const MetricRow = ({ label, value }) => (
    <div className="flex justify-between">
        <span>{label}</span>
        <span className="text-foreground">{value}</span>
    </div>
);

const getStatusColor = (status) => {
    switch (status) {
        case 'PENDING': return 'text-yellow-500';
        case 'SENT': return 'text-blue-500';
        case 'DELIVERED': return 'text-green-500';
        case 'READ': return 'text-green-600';
        case 'FAILED': return 'text-red-500';
        default: return 'text-muted-foreground';
    }
};
