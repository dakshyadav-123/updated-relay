import { format } from "date-fns";
import { useState, useRef, useEffect } from "react";
import { Loader2, RotateCcw, Check, CheckCheck, AlertCircle } from "lucide-react";
import { cn } from "../lib/utils";
import { MessageActionsMenu } from "./MessageActionsMenu";

// Dumb component - takes props, renders UI. No logic.
export const MessageBubble = ({ message, isSelf, showAvatar, senderName, onRetry, onEdit, onDelete, onReport }) => {
    const { content, createdAt, status, deleted, edited } = message;
    const [isEditing, setIsEditing] = useState(false);
    const [editedContent, setEditedContent] = useState(content);
    const textareaRef = useRef(null);

    // Focus textarea when entering edit mode
    useEffect(() => {
        if (isEditing && textareaRef.current) {
            textareaRef.current.focus();
            textareaRef.current.setSelectionRange(editedContent.length, editedContent.length);
        }
    }, [isEditing, editedContent.length]);

    // Handle edit save
    const handleSave = () => {
        if (editedContent.trim() && editedContent !== content) {
            onEdit(message, editedContent.trim());
        }
        setIsEditing(false);
    };

    // Handle edit cancel
    const handleCancel = () => {
        setEditedContent(content);
        setIsEditing(false);
    };

    // Handle keyboard shortcuts in edit mode
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSave();
        } else if (e.key === 'Escape') {
            handleCancel();
        }
    };

    // Render content with mention highlighting
    const renderContentWithMentions = (text) => {
        // Detect @username patterns
        const mentionRegex = /@(\w+)/g;
        const parts = [];
        let lastIndex = 0;
        let match;

        while ((match = mentionRegex.exec(text)) !== null) {
            // Add text before mention
            if (match.index > lastIndex) {
                parts.push(text.slice(lastIndex, match.index));
            }
            // Add mention as highlighted chip
            parts.push(
                <span 
                    key={match.index}
                    className="inline-block px-1.5 py-0.5 mx-0.5 rounded bg-primary/10 font-semibold text-primary"
                >
                    {match[0]}
                </span>
            );
            lastIndex = match.index + match[0].length;
        }

        // Add remaining text
        if (lastIndex < text.length) {
            parts.push(text.slice(lastIndex));
        }

        return parts.length > 0 ? parts : text;
    };

    // Render status indicator based on message status
    const renderStatusIndicator = () => {
        if (!isSelf || deleted) return null; // Hide status for deleted messages

        switch (status) {
            case 'sending':
                return <Loader2 className="w-3 h-3 animate-spin text-muted-foreground" />;
            
            case 'failed':
                return (
                    <div className="flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 text-destructive" />
                        {onRetry && (
                            <button
                                onClick={() => onRetry(message)}
                                className="hover:bg-destructive/10 rounded p-0.5 transition-colors"
                                title="Retry sending"
                                data-testid={`retry-button-${message.id}`}
                            >
                                <RotateCcw className="w-3 h-3 text-destructive" />
                            </button>
                        )}
                    </div>
                );
            
            case 'sent':
                return <Check className="w-3 h-3 text-muted-foreground" />;
            
            case 'delivered':
                return <CheckCheck className="w-3 h-3 text-muted-foreground" />;
            
            case 'read':
                return <CheckCheck className="w-3 h-3 text-blue-500" />;
            
            default:
                return <Check className="w-3 h-3 text-muted-foreground" />;
        }
    };

    return (
        <div
            className={cn(
                "flex w-full mb-1",
                isSelf ? "justify-end" : "justify-start"
            )}
        >
            {!isSelf && (
                <div className="w-8 mr-2 flex-shrink-0 flex flex-col justify-end">
                    {showAvatar ? (
                        <div className="h-8 w-8 rounded-full bg-secondary border border-border flex items-center justify-center text-[10px] font-bold">
                            {senderName?.slice(0, 2).toUpperCase() || "??"}
                        </div>
                    ) : <div className="w-8" />}
                </div>
            )}

            <div
                className={cn(
                    "px-4 py-2 max-w-[75%] sm:max-w-[60%] shadow-sm relative text-sm group transition-all duration-150 cursor-pointer",
                    "rounded-2xl",
                    isSelf
                        ? "bg-[#D9FDD3] dark:bg-primary/20 text-foreground message-bubble-sent hover:shadow-md hover:bg-[#D9FDD3]/90"
                        : "bg-white dark:bg-card text-foreground message-bubble-received hover:bg-muted/40"
                )}
            >
                {/* Message Actions Menu - Only for self messages, not deleted, absolute positioned */}
                {isSelf && !isEditing && !deleted && onEdit && (
                    <div className="absolute top-1 right-1">
                        <MessageActionsMenu
                            onEdit={() => setIsEditing(true)}
                            onDelete={() => onDelete(message)}
                            onReport={() => onReport(message)}
                        />
                    </div>
                )}

                {!isSelf && showAvatar && (
                    <p className="text-[10px] font-bold text-orange-500 mb-1 leading-none opacity-80">
                        {senderName || "User"}
                    </p>
                )}

                {/* Message Content or Edit Mode */}
                {isEditing ? (
                    <>
                        <textarea
                            ref={textareaRef}
                            value={editedContent}
                            onChange={(e) => setEditedContent(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="w-full bg-transparent border border-border rounded p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                            rows={3}
                            data-testid="edit-textarea"
                        />
                        <div className="flex items-center justify-end gap-2 mt-2">
                            <button
                                onClick={handleCancel}
                                className="px-3 py-1 text-xs rounded-lg hover:bg-muted transition-colors"
                                data-testid="cancel-edit"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={!editedContent.trim()}
                                className={cn(
                                    "px-3 py-1 text-xs rounded-lg transition-colors",
                                    editedContent.trim()
                                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                        : "bg-muted text-muted-foreground cursor-not-allowed"
                                )}
                                data-testid="save-edit"
                            >
                                Save
                            </button>
                        </div>
                    </>
                ) : (
                    <p className={cn(
                        "whitespace-pre-wrap leading-relaxed break-words",
                        deleted && "italic text-muted-foreground"
                    )}>
                        {deleted ? content : renderContentWithMentions(content)}
                    </p>
                )}

                {/* Timestamp and Status - Hide during edit mode */}
                {!isEditing && (
                    <div className={cn(
                        "text-[10px] mt-1 flex items-center gap-1 opacity-60 select-none",
                        isSelf ? "justify-end" : "justify-start"
                    )}>
                        {format(new Date(createdAt), 'h:mm a')}
                        {edited && !deleted && (
                            <span className="text-muted-foreground italic ml-1">(edited)</span>
                        )}
                        {isSelf && !deleted && (
                            <span className="ml-1 flex items-center">
                                {renderStatusIndicator()}
                            </span>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
