export const TypingIndicator = ({ userName = 'User' }) => {
    return (
        <div className="flex items-center gap-2 px-4 py-2 opacity-70">
            <div className="h-8 w-8 rounded-full bg-secondary border border-border flex items-center justify-center text-xs font-bold">
                {userName.slice(0, 1).toUpperCase()}
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <span>{userName} is typing</span>
                <div className="flex gap-0.5">
                    <span className="animate-bounce" style={{ animationDelay: '0ms' }}>.</span>
                    <span className="animate-bounce" style={{ animationDelay: '150ms' }}>.</span>
                    <span className="animate-bounce" style={{ animationDelay: '300ms' }}>.</span>
                </div>
            </div>
        </div>
    );
};
