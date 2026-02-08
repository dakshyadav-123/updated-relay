import { Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

/**
 * Loading Spinner Component
 * Reusable loading indicator for async operations
 */
export const LoadingSpinner = ({ size = 'md', text = '', className = '' }) => {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-6 h-6',
        lg: 'w-8 h-8',
        xl: 'w-12 h-12'
    };

    return (
        <div className={cn('flex flex-col items-center justify-center gap-2', className)}>
            <Loader2 className={cn('animate-spin text-primary', sizeClasses[size])} />
            {text && <p className="text-sm text-muted-foreground">{text}</p>}
        </div>
    );
};

/**
 * Full Page Loading State
 */
export const PageLoader = ({ text = 'Loading...' }) => {
    return (
        <div className="flex items-center justify-center h-screen w-full bg-background">
            <LoadingSpinner size="lg" text={text} />
        </div>
    );
};

/**
 * Inline Loading State
 */
export const InlineLoader = ({ text = 'Loading...' }) => {
    return (
        <div className="flex items-center justify-center py-8">
            <LoadingSpinner size="md" text={text} />
        </div>
    );
};