import { useEffect, useRef } from 'react';
import { cn } from '../lib/utils';

// Mock users for mentions
const MOCK_USERS = [
    { id: 'user_alice', name: 'Alice', avatar: 'A' },
    { id: 'user_bob', name: 'Bob', avatar: 'B' },
    { id: 'user_charlie', name: 'Charlie', avatar: 'C' },
    { id: 'user_diana', name: 'Diana', avatar: 'D' },
    { id: 'user_eve', name: 'Eve', avatar: 'E' },
];

export const MentionsDropdown = ({ isOpen, onClose, onSelect, searchQuery, anchorRef }) => {
    const dropdownRef = useRef(null);

    // Filter users based on search query
    const filteredUsers = searchQuery
        ? MOCK_USERS.filter(user => 
            user.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
        : MOCK_USERS;

    // Close on click outside
    useEffect(() => {
        if (!isOpen) return;
        
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target) && 
                anchorRef?.current && !anchorRef.current.contains(e.target)) {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen, onClose, anchorRef]);

    if (!isOpen) return null;

    return (
        <div
            ref={dropdownRef}
            className={cn(
                "absolute bottom-full left-0 mb-2 w-64 bg-card border border-border rounded-lg shadow-xl z-50 max-h-48 overflow-y-auto custom-scrollbar",
                "animate-in fade-in zoom-in-96 duration-150"
            )}
            data-testid="mentions-dropdown"
        >
            <div className="py-1">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                        <button
                            key={user.id}
                            onClick={() => onSelect(user)}
                            className="w-full flex items-center gap-3 px-3 py-2 hover:bg-muted transition-colors text-left"
                            data-testid={`mention-user-${user.id}`}
                        >
                            <div className="h-8 w-8 rounded-full bg-secondary border border-border flex items-center justify-center text-xs font-bold">
                                {user.avatar}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium truncate">{user.name}</div>
                                <div className="text-xs text-muted-foreground truncate">@{user.name.toLowerCase()}</div>
                            </div>
                        </button>
                    ))
                ) : (
                    <div className="px-3 py-2 text-sm text-muted-foreground">
                        No users found
                    </div>
                )}
            </div>
        </div>
    );
};
