import { LogOut, Users, Settings, Search } from "lucide-react";
import { cn } from "../lib/utils";

// Dumb UI component
export const Sidebar = ({ user, onlineUsers, isConnected, onLogout }) => {
    // Mock data for Phase 7 - Sidebar Intelligence
    const mockChatData = {
        isOnline: true,
        isTyping: false, // Set to true to see typing indicator
        lastMessage: "Welcome to the global chat room...",
        unreadCount: 3
    };

    return (
        <div className="flex flex-col h-full bg-white border-r border-border/50 w-80">
            {/* Header */}
            <div className="p-4 bg-muted/30 border-b border-border/50 flex items-center justify-between h-[60px]">
                <div className="flex items-center gap-3">
                    <div className="h-9 w-9 ring-2 ring-background shadow-sm rounded-full overflow-hidden">
                        <div className="h-full w-full bg-primary/10 text-primary font-bold flex items-center justify-center">
                            {user?.name?.[0] || "U"}
                        </div>
                    </div>
                    <div>
                        <p className="text-sm font-semibold leading-none">{user?.name || "User"}</p>
                        <div className="flex items-center gap-1.5 mt-1">
                            <span className={cn(
                                "h-2 w-2 rounded-full",
                                isConnected ? "bg-green-500" : "bg-yellow-500 animate-pulse"
                            )} />
                            <span className="text-[10px] text-muted-foreground font-medium">
                                {isConnected ? "Online" : "Connecting..."}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-1">
                    <button className="text-muted-foreground hover:bg-muted/50 rounded-full h-8 w-8 flex items-center justify-center transition-colors">
                        <Settings className="w-4 h-4" />
                    </button>
                    <button
                        onClick={onLogout}
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full h-8 w-8 flex items-center justify-center transition-colors"
                    >
                        <LogOut className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Search Bar */}
            <div className="p-3">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search chat"
                        className="w-full pl-9 pr-4 py-2 bg-muted/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/70"
                    />
                </div>
            </div>

            {/* Chat List */}
            <div className="flex-1 overflow-y-auto">
                <div className="px-2 py-2 space-y-1">
                    {/* Active Chat with Phase 7 enhancements */}
                    <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-primary/15 border-2 border-primary/30 hover:bg-primary/20 transition-all duration-150 group relative cursor-pointer">
                        {/* Avatar with online status dot */}
                        <div className="relative flex-shrink-0">
                            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                <Users className="w-6 h-6" />
                            </div>
                            {/* Online status indicator */}
                            {mockChatData.isOnline && (
                                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 ring-2 ring-white" />
                            )}
                        </div>
                        
                        <div className="flex-1 text-left min-w-0">
                            <div className="flex justify-between items-baseline">
                                <span className="font-semibold text-sm">General Chat</span>
                                <span className="text-[10px] text-muted-foreground">Now</span>
                            </div>
                            {/* Show typing indicator or last message */}
                            {mockChatData.isTyping ? (
                                <p className="text-xs text-muted-foreground italic truncate max-w-[180px]">
                                    Typing...
                                </p>
                            ) : (
                                <p className="text-xs text-muted-foreground truncate max-w-[180px]">
                                    {mockChatData.lastMessage}
                                </p>
                            )}
                        </div>
                        
                        {/* Unread badge */}
                        {mockChatData.unreadCount > 0 && (
                            <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold">
                                {mockChatData.unreadCount > 99 ? '99+' : mockChatData.unreadCount}
                            </div>
                        )}
                    </button>
                </div>

                <div className="h-px bg-border/40 my-2 mx-4" />

                <div className="px-4 py-2">
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                        Online Users ({onlineUsers ? onlineUsers.length : 0})
                    </h3>
                    <div className="space-y-3">
                        {onlineUsers && onlineUsers.slice(0, 10).map((uid) => (
                            <div key={uid} className="flex items-center gap-2.5 opacity-80 hover:opacity-100 transition-opacity cursor-default">
                                <div className="relative">
                                    <div className="h-7 w-7 border border-border rounded-full bg-muted flex items-center justify-center text-[10px]">
                                        U
                                    </div>
                                    <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-green-500 ring-1 ring-white" />
                                </div>
                                <div className="flex flex-col min-w-0 flex-1">
                                    <span className="text-sm text-foreground/80 truncate">User {uid.slice(0, 4)}</span>
                                    <span className="text-[10px] text-muted-foreground">Active now</span>
                                </div>
                            </div>
                        ))}
                        {(!onlineUsers || onlineUsers.length === 0) && (
                            <p className="text-xs text-muted-foreground italic">No one else is online</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
