import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ChatLayout } from '../ui/ChatLayout';
import { ChatInput } from '../ui/ChatInput';
import { MessageBubble } from '../ui/MessageBubble';
import { DateSeparator } from '../ui/DateSeparator';
import { TypingIndicator } from '../ui/TypingIndicator';
import { ReportModal } from '../ui/ReportModal';
import { GroupInfoPopup } from '../ui/GroupInfoPopup';
import { Sidebar } from '../ui/Sidebar';
import { SettingsDropdown } from '../ui/SettingsDropdown';
import { useChat } from '../features/chat/useChat';
import { initSocket } from '../features/connection/connectionThunks';
import { fetchHistory } from '../features/chat/chatThunks';
import { useConnection } from '../features/connection/useConnection';
import { upsertMessages } from '../state/messagesSlice';
import { Settings, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

const ROOM_ID = 'general';

export const ChatPage = () => {
    const dispatch = useDispatch();
    const { messages, send } = useChat(ROOM_ID);
    const { status } = useConnection();
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const settingsButtonRef = useRef(null);
    
    // Auto-scroll state
    const messagesContainerRef = useRef(null);
    const [isNearBottom, setIsNearBottom] = useState(true);
    const [showNewMessageButton, setShowNewMessageButton] = useState(false);
    const prevMessagesLengthRef = useRef(messages.length);
    
    // Typing indicator state (mock for now)
    const [isTyping, setIsTyping] = useState(false);

    // Report modal state
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    const [reportingMessage, setReportingMessage] = useState(null);

    // Group info popup state
    const [isGroupInfoOpen, setIsGroupInfoOpen] = useState(false);

    // Fake user state for now, matching "frontend copy" feature set (which was minimal on auth)
    const user = { name: 'Me', id: 'user_me' };

    // Presence state (using redux)
    const onlineUsers = useSelector(state => Object.keys(state.presence?.users || {}));
    
    // Mock member count
    const totalMembers = 12;
    const onlineCount = onlineUsers.length || 3;

    useEffect(() => {
        dispatch(initSocket('demo_token'));
        dispatch(fetchHistory(ROOM_ID));
    }, [dispatch]);

    // Auto-scroll logic
    useEffect(() => {
        const container = messagesContainerRef.current;
        if (!container) return;

        // Auto scroll to bottom only if user is near bottom
        if (isNearBottom && messages.length > 0) {
            container.scrollTop = container.scrollHeight;
        }

        // Show "New Messages" button if user scrolled up and new message arrived
        if (!isNearBottom && messages.length > prevMessagesLengthRef.current) {
            setShowNewMessageButton(true);
        }

        prevMessagesLengthRef.current = messages.length;
    }, [messages, isNearBottom]);

    // Handle scroll to detect if user is near bottom
    const handleScroll = () => {
        const container = messagesContainerRef.current;
        if (!container) return;

        const threshold = 100; // pixels from bottom
        const distanceFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
        const nearBottom = distanceFromBottom < threshold;

        setIsNearBottom(nearBottom);

        // Hide new message button when scrolled to bottom
        if (nearBottom) {
            setShowNewMessageButton(false);
        }
    };

    // Scroll to bottom handler
    const scrollToBottom = () => {
        const container = messagesContainerRef.current;
        if (container) {
            container.scrollTo({
                top: container.scrollHeight,
                behavior: 'smooth'
            });
            setShowNewMessageButton(false);
        }
    };

    // Helper function to check if date changed between messages
    const shouldShowDateSeparator = (currentMsg, prevMsg) => {
        if (!prevMsg) return true; // Show for first message
        const currentDate = format(new Date(currentMsg.createdAt), 'yyyy-MM-dd');
        const prevDate = format(new Date(prevMsg.createdAt), 'yyyy-MM-dd');
        return currentDate !== prevDate;
    };

    // Retry handler for failed messages
    const handleRetry = (message) => {
        if (message.status === 'failed') {
            // Update message status to 'sending'
            dispatch(upsertMessages([{ ...message, status: 'sending' }]));
            
            // Simulate retry (call existing send logic)
            setTimeout(() => {
                // Simulate success after retry
                dispatch(upsertMessages([{ ...message, status: 'delivered' }]));
            }, 1000);
        }
    };

    // Edit handler - updates message content
    const handleEdit = (message, newContent) => {
        // Update message in Redux with new content
        dispatch(upsertMessages([{
            ...message,
            content: newContent,
            edited: true,
            editedAt: new Date().toISOString()
        }]));
        console.log('Message edited:', { id: message.id, newContent });
    };

    // Delete handler - removes message from Redux
    const handleDelete = (message) => {
        // In a real app, this would call an API to delete the message
        // For now, we'll filter it out from the local state
        // Since Redux Toolkit uses Immer, we can't directly filter in reducer
        // We'll need to add a delete action to messagesSlice or use a workaround
        console.log('Message deleted:', message.id);
        
        // Workaround: Update message to mark it as deleted
        // In production, you'd have a proper deleteMessage action
        dispatch(upsertMessages([{
            ...message,
            content: '[Message deleted]',
            deleted: true
        }]));
    };

    // Report handler - opens report modal
    const handleReport = (message) => {
        setReportingMessage(message);
        setIsReportModalOpen(true);
    };

    // Mock typing indicator (show for 3 seconds on mount for demo)
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsTyping(true);
            setTimeout(() => setIsTyping(false), 3000);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    // Add mock messages for demo purposes (Phase 2-3 demonstration)
    useEffect(() => {
        // Only add mock messages if no messages exist and no backend connection
        if (messages.length === 0 && status !== 'CONNECTED') {
            // Mock messages with different states for Phase 3 demo
            const mockMessages = [
                {
                    id: 'mock1',
                    content: 'Hey everyone! Welcome to the chat.',
                    senderId: 'user_alice',
                    roomId: ROOM_ID,
                    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
                    status: 'delivered',
                },
                {
                    id: 'mock2',
                    content: 'Thanks! Excited to be here.',
                    senderId: 'user_bob',
                    roomId: ROOM_ID,
                    createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
                    status: 'delivered',
                },
                {
                    id: 'mock3',
                    content: 'Good morning!',
                    senderId: 'user_charlie',
                    roomId: ROOM_ID,
                    createdAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago (Today)
                    status: 'delivered',
                },
                {
                    id: 'mock4',
                    content: 'How is everyone doing?',
                    senderId: 'user_me',
                    roomId: ROOM_ID,
                    createdAt: new Date(Date.now() - 600000).toISOString(), // 10 mins ago (Today)
                    status: 'read',
                },
                {
                    id: 'mock5',
                    content: 'Just checking the new features!',
                    senderId: 'user_me',
                    roomId: ROOM_ID,
                    createdAt: new Date(Date.now() - 300000).toISOString(), // 5 mins ago (Today)
                    status: 'delivered',
                },
                {
                    id: 'mock6',
                    content: 'This message is sending...',
                    senderId: 'user_me',
                    roomId: ROOM_ID,
                    createdAt: new Date(Date.now() - 60000).toISOString(), // 1 min ago (Today)
                    status: 'sending',
                },
                {
                    id: 'mock7',
                    content: 'This message failed to send.',
                    senderId: 'user_me',
                    roomId: ROOM_ID,
                    createdAt: new Date(Date.now() - 30000).toISOString(), // 30 secs ago (Today)
                    status: 'failed',
                },
            ];
            
            // Dispatch mock messages to Redux store using correct action
            dispatch(upsertMessages(mockMessages));
        }
    }, [dispatch, messages.length, status]);

    // Header Component (Inline for now or move to internal component)
    const ChatHeader = () => (
        <div className="h-[60px] px-4 bg-card/95 backdrop-blur-sm border-b border-border/50 flex items-center justify-between z-10 shadow-sm">
            <div 
                className="flex items-center gap-3 cursor-pointer hover:bg-muted/30 py-2 px-3 -ml-3 rounded-lg transition-colors"
                onClick={() => setIsGroupInfoOpen(true)}
            >
                <div className="h-10 w-10 ring-1 ring-border shadow-sm rounded-full bg-secondary flex items-center justify-center font-bold text-primary">
                    #
                </div>
                <div className="flex flex-col">
                    <h2 className="text-sm font-semibold leading-none">General Chat</h2>
                    <p className="text-xs text-muted-foreground mt-1">
                        {totalMembers} members • {onlineCount} online
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-2 relative">
                <button
                    ref={settingsButtonRef}
                    onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                    className="h-10 w-10 flex items-center justify-center rounded-full text-muted-foreground hover:bg-muted font-bold transition-colors"
                    aria-label="Settings"
                    data-testid="settings-button"
                >
                    <Settings className="w-5 h-5" />
                </button>
                <SettingsDropdown
                    isOpen={isSettingsOpen}
                    onClose={() => setIsSettingsOpen(false)}
                    anchorRef={settingsButtonRef}
                />
            </div>
        </div>
    );

    return (
        <ChatLayout
            sidebar={
                <Sidebar
                    user={user}
                    onlineUsers={onlineUsers}
                    isConnected={status === 'CONNECTED'}
                    onLogout={() => window.location.reload()} // Dummy logout
                />
            }
            chat={
                <>
                    <ChatHeader />

                    {/* Messages Area */}
                    <div 
                        ref={messagesContainerRef}
                        onScroll={handleScroll}
                        className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar z-0 relative"
                    >
                        {messages.length === 0 ? (
                            <div className="flex h-full items-center justify-center flex-col gap-2 opacity-20">
                                <div className="h-16 w-16 rounded-full bg-muted animate-pulse" />
                                <p className="text-sm font-medium">Ready to chat</p>
                            </div>
                        ) : (
                            messages.map((msg, index) => {
                                const isSelf = msg.senderId === user.id;
                                const showAvatar = !isSelf && (index === 0 || messages[index - 1].senderId !== msg.senderId);
                                const showDateSep = shouldShowDateSeparator(msg, messages[index - 1]);
                                
                                return (
                                    <div key={msg.id}>
                                        {showDateSep && <DateSeparator date={msg.createdAt} />}
                                        <MessageBubble
                                            message={msg}
                                            isSelf={isSelf}
                                            showAvatar={showAvatar}
                                            senderName={msg.senderId}
                                            onRetry={handleRetry}
                                            onEdit={handleEdit}
                                            onDelete={handleDelete}
                                            onReport={handleReport}
                                        />
                                    </div>
                                );
                            })
                        )}
                        
                        {/* Typing Indicator */}
                        {isTyping && <TypingIndicator userName="Alice" />}

                        {/* New Messages Button (Floating Overlay) */}
                        {showNewMessageButton && (
                            <button
                                onClick={scrollToBottom}
                                className="fixed bottom-24 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all z-20 animate-in fade-in slide-in-from-top-2"
                                data-testid="new-messages-button"
                            >
                                <span className="text-sm font-medium">New Messages</span>
                                <ChevronDown className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    <ChatInput onSend={send} disabled={false} />

                    {/* Report Modal */}
                    <ReportModal
                        isOpen={isReportModalOpen}
                        onClose={() => {
                            setIsReportModalOpen(false);
                            setReportingMessage(null);
                        }}
                        messageContent={reportingMessage?.content}
                    />

                    {/* Group Info Popup */}
                    <GroupInfoPopup
                        isOpen={isGroupInfoOpen}
                        onClose={() => setIsGroupInfoOpen(false)}
                        groupName="General Chat"
                    />
                </>
            }
        />
    );
};
