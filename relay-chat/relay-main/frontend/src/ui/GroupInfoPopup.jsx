import { useState, useEffect, useRef } from 'react';
import { X, Search, Crown, UserPlus, UserMinus, Shield, LogOut, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';

// Mock data
const MOCK_MEMBERS = [
    { id: 'user_me', name: 'Me', isAdmin: true, isOnline: true, isCreator: true },
    { id: 'user_alice', name: 'Alice', isAdmin: true, isOnline: true, isCreator: false },
    { id: 'user_bob', name: 'Bob', isAdmin: false, isOnline: true, isCreator: false },
    { id: 'user_charlie', name: 'Charlie', isAdmin: false, isOnline: false, isCreator: false },
    { id: 'user_diana', name: 'Diana', isAdmin: false, isOnline: true, isCreator: false },
    { id: 'user_eve', name: 'Eve', isAdmin: false, isOnline: false, isCreator: false },
];

export const GroupInfoPopup = ({ isOpen, onClose, groupName = "General Chat" }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isEditingName, setIsEditingName] = useState(false);
    const [editedName, setEditedName] = useState(groupName);
    const popupRef = useRef(null);

    // Filter members based on search
    const filteredMembers = searchQuery
        ? MOCK_MEMBERS.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase()))
        : MOCK_MEMBERS;

    const admins = filteredMembers.filter(m => m.isAdmin);
    const regularMembers = filteredMembers.filter(m => !m.isAdmin).sort((a, b) => a.name.localeCompare(b.name));
    const onlineCount = MOCK_MEMBERS.filter(m => m.isOnline).length;

    // Close on ESC
    useEffect(() => {
        if (!isOpen) return;

        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };

        document.addEventListener('keydown', handleEsc);
        return () => document.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div 
                className="fixed inset-0 bg-black/50 z-50 animate-in fade-in duration-150"
                onClick={onClose}
            />

            {/* Popup */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                <div
                    ref={popupRef}
                    className={cn(
                        "bg-card border border-border rounded-xl shadow-2xl w-full max-w-md pointer-events-auto max-h-[90vh] flex flex-col",
                        "animate-in fade-in zoom-in-96 duration-150"
                    )}
                    data-testid="group-info-popup"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
                        <h3 className="text-base font-bold">Group Info</h3>
                        <button
                            onClick={onClose}
                            className="h-8 w-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Content - Scrollable */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar">
                        {/* Group Name */}
                        <div className="p-4 border-b border-border">
                            {isEditingName ? (
                                <div className="space-y-2">
                                    <input
                                        type="text"
                                        value={editedName}
                                        onChange={(e) => setEditedName(e.target.value)}
                                        className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        autoFocus
                                    />
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => {
                                                setEditedName(groupName);
                                                setIsEditingName(false);
                                            }}
                                            className="flex-1 px-3 py-1.5 text-xs rounded-lg hover:bg-muted transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={() => {
                                                console.log('Group name changed:', editedName);
                                                setIsEditingName(false);
                                            }}
                                            className="flex-1 px-3 py-1.5 text-xs rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                                        >
                                            Save
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div
                                    onClick={() => setIsEditingName(true)}
                                    className="cursor-pointer hover:bg-muted/50 p-2 rounded-lg transition-colors"
                                >
                                    <div className="text-lg font-bold">{editedName}</div>
                                    <div className="text-xs text-muted-foreground">Click to edit</div>
                                </div>
                            )}
                            <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                                <span>{MOCK_MEMBERS.length} members</span>
                                <span>•</span>
                                <span>{onlineCount} online</span>
                            </div>
                        </div>

                        {/* Search Members */}
                        <div className="p-4 border-b border-border">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search members..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-3 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                />
                            </div>
                        </div>

                        {/* Admins List */}
                        {admins.length > 0 && (
                            <div className="p-4 border-b border-border">
                                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
                                    Admins ({admins.length})
                                </h4>
                                <div className="space-y-2">
                                    {admins.map((member) => (
                                        <MemberItem key={member.id} member={member} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Members List */}
                        <div className="p-4">
                            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
                                Members ({regularMembers.length})
                            </h4>
                            <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                                {regularMembers.map((member) => (
                                    <MemberItem key={member.id} member={member} />
                                ))}
                            </div>
                        </div>

                        {/* Permissions Placeholder */}
                        <div className="p-4 border-t border-border bg-muted/30">
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Shield className="w-4 h-4" />
                                <span>Permissions (Coming Soon)</span>
                            </div>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-4 border-t border-border space-y-2 shrink-0">
                        <button
                            onClick={() => console.log('Add member')}
                            className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-sm"
                        >
                            <UserPlus className="w-4 h-4" />
                            Add Member
                        </button>
                        <button
                            onClick={() => console.log('Leave group')}
                            className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg hover:bg-muted transition-colors text-sm"
                        >
                            <LogOut className="w-4 h-4" />
                            Leave Group
                        </button>
                        <button
                            onClick={() => console.log('Delete group')}
                            className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg hover:bg-destructive/10 text-destructive transition-colors text-sm"
                        >
                            <Trash2 className="w-4 h-4" />
                            Delete Group
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

const MemberItem = ({ member }) => {
    return (
        <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
                <div className="relative">
                    <div className="h-10 w-10 rounded-full bg-secondary border border-border flex items-center justify-center text-sm font-bold">
                        {member.name.slice(0, 1)}
                    </div>
                    {member.isOnline && (
                        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 ring-2 ring-card" />
                    )}
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{member.name}</span>
                        {member.isCreator && (
                            <Crown className="w-3 h-3 text-yellow-500" title="Creator" />
                        )}
                        {member.isAdmin && !member.isCreator && (
                            <Shield className="w-3 h-3 text-blue-500" title="Admin" />
                        )}
                    </div>
                    <div className="text-xs text-muted-foreground">
                        {member.isOnline ? 'Active now' : 'Offline'}
                    </div>
                </div>
            </div>
            {!member.isCreator && (
                <div className="flex gap-1">
                    <button
                        onClick={() => console.log('Promote/Remove admin', member.id)}
                        className="h-7 w-7 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
                        title={member.isAdmin ? 'Remove admin' : 'Promote to admin'}
                    >
                        <Shield className="w-3.5 h-3.5" />
                    </button>
                    <button
                        onClick={() => console.log('Remove member', member.id)}
                        className="h-7 w-7 rounded-full hover:bg-destructive/10 flex items-center justify-center transition-colors"
                        title="Remove member"
                    >
                        <UserMinus className="w-3.5 h-3.5 text-destructive" />
                    </button>
                </div>
            )}
        </div>
    );
};
