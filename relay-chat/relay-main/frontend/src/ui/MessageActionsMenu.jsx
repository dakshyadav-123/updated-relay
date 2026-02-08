import { useEffect, useRef, useState } from 'react';
import { MoreVertical, Edit3, Trash2, Flag } from 'lucide-react';
import { cn } from '../lib/utils';

export const MessageActionsMenu = ({ onEdit, onDelete, onReport }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);

    // Close on click outside
    useEffect(() => {
        if (!isOpen) return;
        
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    const handleAction = (action) => {
        setIsOpen(false);
        action();
    };

    return (
        <div ref={menuRef} className="relative">
            {/* Three-dots button - visible at 20% on message hover, 100% on button hover */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "h-6 w-6 rounded-full flex items-center justify-center",
                    "opacity-20 group-hover:opacity-20 hover:!opacity-100",
                    "transition-opacity duration-150",
                    isOpen && "opacity-100"
                )}
                data-testid="message-actions-button"
            >
                <MoreVertical className="w-4 h-4" />
            </button>

            {/* Dropdown menu with improved animation */}
            {isOpen && (
                <div 
                    className={cn(
                        "absolute right-0 top-full mt-1 w-40 bg-card border border-border rounded-lg shadow-xl z-50",
                        "animate-in fade-in zoom-in-96 duration-150"
                    )}
                >
                    <div className="py-1">
                        <button
                            onClick={() => handleAction(onEdit)}
                            className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors"
                            data-testid="action-edit"
                        >
                            <Edit3 className="w-4 h-4" />
                            <span>Edit</span>
                        </button>
                        <button
                            onClick={() => handleAction(onDelete)}
                            className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-destructive/10 text-destructive transition-colors"
                            data-testid="action-delete"
                        >
                            <Trash2 className="w-4 h-4" />
                            <span>Delete</span>
                        </button>
                        <button
                            onClick={() => handleAction(onReport)}
                            className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors"
                            data-testid="action-report"
                        >
                            <Flag className="w-4 h-4" />
                            <span>Report</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
