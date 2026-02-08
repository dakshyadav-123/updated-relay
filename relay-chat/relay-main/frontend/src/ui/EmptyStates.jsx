import { MessageSquare, Users, Search, Wifi } from 'lucide-react';
import { cn } from '../lib/utils';

/**
 * Base Empty State Component
 */
const EmptyStateBase = ({ icon: Icon, title, description, action, className = '' }) => {
    return (
        <div className={cn('flex flex-col items-center justify-center text-center p-8', className)}>
            <div className="mb-4 p-4 rounded-full bg-muted/50">
                {Icon && <Icon className="w-8 h-8 text-muted-foreground" />}
            </div>
            <h3 className="text-lg font-semibold mb-2 text-foreground">{title}</h3>
            {description && (
                <p className="text-sm text-muted-foreground mb-4 max-w-sm">{description}</p>
            )}
            {action && <div>{action}</div>}
        </div>
    );
};

/**
 * Empty Messages State
 */
export const EmptyMessages = ({ className }) => {
    return (
        <EmptyStateBase
            icon={MessageSquare}
            title="No messages yet"
            description="Start the conversation by sending the first message!"
            className={className}
        />
    );
};

/**
 * Empty Chat List State
 */
export const EmptyChats = ({ className }) => {
    return (
        <EmptyStateBase
            icon={Users}
            title="No chats found"
            description="You don't have any conversations yet. Start chatting!"
            className={className}
        />
    );
};

/**
 * Empty Search Results State
 */
export const EmptySearchResults = ({ query, className }) => {
    return (
        <EmptyStateBase
            icon={Search}
            title="No results found"
            description={query ? `No results for "${query}"` : 'Try searching for something else'}
            className={className}
        />
    );
};

/**
 * Connection Error State
 */
export const ConnectionError = ({ onRetry, className }) => {
    return (
        <EmptyStateBase
            icon={Wifi}
            title="Connection lost"
            description="Unable to connect to the server. Please check your connection and try again."
            action={
                onRetry && (
                    <button
                        onClick={onRetry}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                    >
                        Retry Connection
                    </button>
                )
            }
            className={className}
        />
    );
};

/**
 * Generic Error State
 */
export const ErrorState = ({ title = 'Something went wrong', message, onRetry, className }) => {
    return (
        <EmptyStateBase
            title={title}
            description={message || 'An unexpected error occurred. Please try again.'}
            action={
                onRetry && (
                    <button
                        onClick={onRetry}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                    >
                        Try Again
                    </button>
                )
            }
            className={className}
        />
    );
};