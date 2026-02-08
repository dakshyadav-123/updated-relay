import { useEffect, useRef } from 'react';
import { cn } from '../lib/utils';

// Lightweight emoji dataset (common emojis only, ~50 emojis)
const EMOJI_CATEGORIES = {
    'Smileys': ['😀', '😃', '😄', '😁', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋'],
    'Gestures': ['👍', '👎', '👌', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '👇', '☝️', '👏', '🙌', '🤝', '🙏'],
    'Symbols': ['❤️', '💙', '💚', '💛', '🧡', '💜', '🖤', '🤍', '💯', '✨', '⭐', '🌟', '💫', '🔥', '✅', '❌'],
};

export const EmojiPicker = ({ isOpen, onClose, onEmojiSelect, anchorRef }) => {
    const pickerRef = useRef(null);

    // Close on click outside
    useEffect(() => {
        if (!isOpen) return;
        
        const handleClickOutside = (e) => {
            if (pickerRef.current && !pickerRef.current.contains(e.target) && 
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
            ref={pickerRef}
            className={cn(
                "absolute bottom-full left-0 mb-2 w-80 bg-card border border-border rounded-xl shadow-2xl z-50",
                "animate-in fade-in slide-in-from-bottom-2 duration-150"
            )}
        >
            {/* Header */}
            <div className="px-3 py-2 border-b border-border">
                <h3 className="text-xs font-bold text-muted-foreground">Pick an emoji</h3>
            </div>

            {/* Emoji Grid */}
            <div className="p-3 max-h-64 overflow-y-auto custom-scrollbar">
                {Object.entries(EMOJI_CATEGORIES).map(([category, emojis]) => (
                    <div key={category} className="mb-3">
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                            {category}
                        </div>
                        <div className="grid grid-cols-8 gap-1">
                            {emojis.map((emoji, index) => (
                                <button
                                    key={`${emoji}-${index}`}
                                    onClick={() => {
                                        onEmojiSelect(emoji);
                                        onClose();
                                    }}
                                    className="h-10 w-10 flex items-center justify-center text-xl hover:bg-muted rounded transition-colors"
                                    data-testid={`emoji-${emoji}`}
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
