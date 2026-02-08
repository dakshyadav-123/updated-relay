import { useState, useEffect, useRef } from 'react';
import { X, Sun, Moon, Type, LayoutGrid, Minimize2, Bell, Volume2, Download } from 'lucide-react';
import { cn } from '../lib/utils';

export const SettingsDropdown = ({ isOpen, onClose, anchorRef }) => {
    const dropdownRef = useRef(null);
    
    // Local state for settings (not persisted yet)
    const [settings, setSettings] = useState({
        theme: 'light',
        textSize: 'medium',
        density: 'comfortable',
        reducedMotion: false,
        enterToSend: true,
        compactMode: false,
        messageGrouping: true,
        soundNotifications: true,
        desktopNotifications: false,
        perChatMute: false
    });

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

    // Apply theme
    useEffect(() => {
        if (settings.theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [settings.theme]);

    const toggleSetting = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const setSetting = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    if (!isOpen) return null;

    return (
        <div
            ref={dropdownRef}
            className={cn(
                "absolute top-16 right-4 w-80 bg-card border border-border rounded-xl shadow-2xl z-50 overflow-hidden",
                "animate-in fade-in slide-in-from-top-2 duration-200"
            )}
        >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
                <h3 className="text-sm font-bold">Settings</h3>
                <button
                    onClick={onClose}
                    className="h-7 w-7 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
                    aria-label="Close settings"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>

            {/* Content */}
            <div className="max-h-[70vh] overflow-y-auto custom-scrollbar">
                {/* Appearance Section */}
                <div className="p-4 border-b border-border">
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
                        Appearance
                    </h4>
                    
                    {/* Theme */}
                    <div className="mb-4">
                        <label className="text-xs font-semibold mb-2 block">Theme</label>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setSetting('theme', 'light')}
                                className={cn(
                                    "flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium transition-colors",
                                    settings.theme === 'light'
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-muted hover:bg-muted/80"
                                )}
                            >
                                <Sun className="w-4 h-4" />
                                Light
                            </button>
                            <button
                                onClick={() => setSetting('theme', 'dark')}
                                className={cn(
                                    "flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium transition-colors",
                                    settings.theme === 'dark'
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-muted hover:bg-muted/80"
                                )}
                            >
                                <Moon className="w-4 h-4" />
                                Dark
                            </button>
                        </div>
                    </div>

                    {/* Text Size */}
                    <div className="mb-4">
                        <label className="text-xs font-semibold mb-2 block">Text Size</label>
                        <div className="flex gap-2">
                            {['small', 'medium', 'large'].map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSetting('textSize', size)}
                                    className={cn(
                                        "flex-1 py-2 px-3 rounded-lg text-xs font-medium capitalize transition-colors",
                                        settings.textSize === size
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-muted hover:bg-muted/80"
                                    )}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Density */}
                    <div className="mb-4">
                        <label className="text-xs font-semibold mb-2 block">Density</label>
                        <div className="flex gap-2">
                            {['comfortable', 'compact'].map(density => (
                                <button
                                    key={density}
                                    onClick={() => setSetting('density', density)}
                                    className={cn(
                                        "flex-1 py-2 px-3 rounded-lg text-xs font-medium capitalize transition-colors",
                                        settings.density === density
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-muted hover:bg-muted/80"
                                    )}
                                >
                                    {density}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Reduced Motion */}
                    <ToggleItem
                        label="Reduced Motion"
                        checked={settings.reducedMotion}
                        onChange={() => toggleSetting('reducedMotion')}
                    />
                </div>

                {/* Messages Section */}
                <div className="p-4 border-b border-border">
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
                        Messages
                    </h4>
                    <ToggleItem
                        label="Enter to Send"
                        checked={settings.enterToSend}
                        onChange={() => toggleSetting('enterToSend')}
                    />
                    <ToggleItem
                        label="Compact Mode"
                        checked={settings.compactMode}
                        onChange={() => toggleSetting('compactMode')}
                    />
                    <ToggleItem
                        label="Message Grouping"
                        checked={settings.messageGrouping}
                        onChange={() => toggleSetting('messageGrouping')}
                    />
                </div>

                {/* Notifications Section */}
                <div className="p-4 border-b border-border">
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
                        Notifications
                    </h4>
                    <ToggleItem
                        label="Sound Notifications"
                        checked={settings.soundNotifications}
                        onChange={() => toggleSetting('soundNotifications')}
                    />
                    <ToggleItem
                        label="Desktop Notifications"
                        checked={settings.desktopNotifications}
                        onChange={() => toggleSetting('desktopNotifications')}
                    />
                    <ToggleItem
                        label="Per-Chat Mute"
                        checked={settings.perChatMute}
                        onChange={() => toggleSetting('perChatMute')}
                        disabled={true}
                    />
                </div>

                {/* Power Section */}
                <div className="p-4">
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
                        Power
                    </h4>
                    <button
                        className="w-full flex items-center gap-3 py-2 px-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                        onClick={() => alert('Export Chat - Coming Soon')}
                    >
                        <Download className="w-4 h-4" />
                        <span className="text-xs font-medium">Export Chat</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

const ToggleItem = ({ label, checked, onChange, disabled = false }) => {
    return (
        <div className="flex items-center justify-between py-2">
            <span className="text-xs font-medium">{label}</span>
            <button
                onClick={onChange}
                disabled={disabled}
                className={cn(
                    "relative w-10 h-5 rounded-full transition-colors",
                    checked ? "bg-primary" : "bg-muted-foreground/30",
                    disabled && "opacity-50 cursor-not-allowed"
                )}
            >
                <span
                    className={cn(
                        "absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-200",
                        checked && "translate-x-5"
                    )}
                />
            </button>
        </div>
    );
};
