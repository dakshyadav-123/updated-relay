import { format, isToday, isYesterday } from 'date-fns';

export const DateSeparator = ({ date }) => {
    const getDateLabel = (dateStr) => {
        const d = new Date(dateStr);
        if (isToday(d)) return 'Today';
        if (isYesterday(d)) return 'Yesterday';
        return format(d, 'MMMM d, yyyy');
    };

    return (
        <div className="flex items-center justify-center my-4 gap-3">
            <div className="flex-1 h-px bg-border" />
            <div className="px-3 py-1 bg-muted/50 rounded-full text-xs font-semibold text-muted-foreground">
                {getDateLabel(date)}
            </div>
            <div className="flex-1 h-px bg-border" />
        </div>
    );
};
