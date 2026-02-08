import { SendHorizontal, Paperclip, Smile } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { cn } from '../lib/utils';
import { EmojiPicker } from './EmojiPicker';
import { MentionsDropdown } from './MentionsDropdown';

export const ChatInput = ({ onSend, disabled }) => {
    const [value, setValue] = useState('');
    const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);
    const [isMentionsOpen, setIsMentionsOpen] = useState(false);
    const [mentionSearchQuery, setMentionSearchQuery] = useState('');
    const [mentionStartPos, setMentionStartPos] = useState(null);
    const textareaRef = useRef(null);
    const emojiButtonRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (value.trim() && !disabled) {
            onSend(value);
            setValue('');
            // Reset textarea height after sending
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
            // Close mentions if open
            setIsMentionsOpen(false);
            setMentionStartPos(null);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey && !isMentionsOpen) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    // Detect @ symbol for mentions
    const handleInputChange = (e) => {
        const newValue = e.target.value;
        setValue(newValue);

        const textarea = textareaRef.current;
        if (!textarea) return;

        const cursorPos = textarea.selectionStart;
        const textBeforeCursor = newValue.slice(0, cursorPos);
        
        // Find last @ before cursor
        const lastAtIndex = textBeforeCursor.lastIndexOf('@');
        
        if (lastAtIndex !== -1) {
            // Check if @ is at start or preceded by whitespace
            const charBeforeAt = lastAtIndex > 0 ? textBeforeCursor[lastAtIndex - 1] : ' ';
            const isValidMentionStart = charBeforeAt === ' ' || charBeforeAt === '\n' || lastAtIndex === 0;
            
            if (isValidMentionStart) {
                const searchQuery = textBeforeCursor.slice(lastAtIndex + 1);
                // Check if search query contains spaces (invalid mention)
                if (!searchQuery.includes(' ') && !searchQuery.includes('\n')) {
                    setMentionSearchQuery(searchQuery);
                    setMentionStartPos(lastAtIndex);
                    setIsMentionsOpen(true);
                    return;
                }
            }
        }
        
        // Close mentions if @ not found or invalid
        setIsMentionsOpen(false);
        setMentionStartPos(null);
    };

    // Handle mention selection
    const handleMentionSelect = (user) => {
        const textarea = textareaRef.current;
        if (!textarea || mentionStartPos === null) return;

        const cursorPos = textarea.selectionStart;
        const beforeMention = value.slice(0, mentionStartPos);
        const afterCursor = value.slice(cursorPos);
        const mention = `@${user.name.toLowerCase()}`;
        const newValue = beforeMention + mention + ' ' + afterCursor;
        
        setValue(newValue);
        
        // Set cursor after mention
        setTimeout(() => {
            const newCursorPos = mentionStartPos + mention.length + 1;
            textarea.setSelectionRange(newCursorPos, newCursorPos);
            textarea.focus();
        }, 0);

        setIsMentionsOpen(false);
        setMentionStartPos(null);
    };

    // Dynamic textarea height adjustment
    const adjustTextareaHeight = () => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        // Reset height to auto to get correct scrollHeight
        textarea.style.height = 'auto';
        
        // Calculate new height (max 150px)
        const newHeight = Math.min(textarea.scrollHeight, 150);
        textarea.style.height = `${newHeight}px`;
    };

    // Adjust height when value changes
    useEffect(() => {
        adjustTextareaHeight();
    }, [value]);

    // Handle emoji selection
    const handleEmojiSelect = (emoji) => {
        const textarea = textareaRef.current;
        if (!textarea) {
            setValue(prev => prev + emoji);
            return;
        }

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const newValue = value.slice(0, start) + emoji + value.slice(end);
        
        setValue(newValue);
        
        // Restore cursor position after emoji insertion
        setTimeout(() => {
            const newCursorPos = start + emoji.length;
            textarea.setSelectionRange(newCursorPos, newCursorPos);
            textarea.focus();
        }, 0);
    };

    return (
        <div className="p-3 bg-card/95 backdrop-blur-sm border-t border-border z-10 w-full">
            <form
                onSubmit={handleSubmit}
                className="max-w-4xl mx-auto flex items-end gap-2 bg-muted/30 p-1.5 rounded-3xl border border-border/50 shadow-sm focus-within:ring-2 focus-within:ring-primary/20 focus-within:bg-background transition-all relative"
            >
                {/* Emoji Button */}
                <button 
                    ref={emojiButtonRef}
                    type="button" 
                    onClick={() => setIsEmojiPickerOpen(!isEmojiPickerOpen)}
                    className="h-10 w-10 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted shrink-0 transition-colors"
                    data-testid="emoji-button"
                >
                    <Smile className="w-5 h-5" />
                </button>

                {/* Emoji Picker Overlay */}
                <EmojiPicker
                    isOpen={isEmojiPickerOpen}
                    onClose={() => setIsEmojiPickerOpen(false)}
                    onEmojiSelect={handleEmojiSelect}
                    anchorRef={emojiButtonRef}
                />

                {/* Mentions Dropdown Overlay */}
                <MentionsDropdown
                    isOpen={isMentionsOpen}
                    onClose={() => {
                        setIsMentionsOpen(false);
                        setMentionStartPos(null);
                    }}
                    onSelect={handleMentionSelect}
                    searchQuery={mentionSearchQuery}
                    anchorRef={textareaRef}
                />

                {/* Attachment Button (Disabled with Tooltip) */}
                <div className="relative group">
                    <button 
                        type="button" 
                        disabled
                        className="h-10 w-10 rounded-full flex items-center justify-center text-muted-foreground/50 shrink-0 cursor-not-allowed"
                        data-testid="attachment-button"
                    >
                        <Paperclip className="w-5 h-5" />
                    </button>
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-foreground text-background text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        Attachments coming soon
                    </div>
                </div>

                {/* Dynamic Textarea */}
                <textarea
                    ref={textareaRef}
                    className="flex-1 bg-transparent py-3 px-2 min-h-[44px] max-h-[150px] focus:outline-none text-sm placeholder:text-muted-foreground/70 resize-none overflow-y-auto custom-scrollbar"
                    placeholder="Type a message"
                    value={value}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    disabled={disabled}
                    rows={1}
                    data-testid="message-input"
                />

                {/* Send Button */}
                <button
                    type="submit"
                    disabled={!value.trim() || disabled}
                    className={cn(
                        "h-10 w-10 rounded-full shrink-0 transition-all duration-200 flex items-center justify-center",
                        value.trim()
                            ? "bg-primary text-primary-foreground shadow-md hover:scale-105 hover:shadow-lg"
                            : "bg-muted text-muted-foreground opacity-50 cursor-not-allowed"
                    )}
                    data-testid="send-button"
                >
                    <SendHorizontal className="w-5 h-5 ml-0.5" />
                </button>
            </form>
        </div>
    );
};
