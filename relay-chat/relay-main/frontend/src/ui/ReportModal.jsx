import { useEffect, useRef, useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';

const REPORT_OPTIONS = [
    { id: 'spam', label: 'Spam', description: 'Unwanted commercial content' },
    { id: 'abuse', label: 'Abuse', description: 'Harmful or offensive content' },
    { id: 'harassment', label: 'Harassment', description: 'Bullying or threatening behavior' },
    { id: 'other', label: 'Other', description: 'Something else' },
];

export const ReportModal = ({ isOpen, onClose, messageContent }) => {
    const [selectedReason, setSelectedReason] = useState(null);
    const modalRef = useRef(null);

    // Close on ESC key
    useEffect(() => {
        if (!isOpen) return;

        const handleEsc = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEsc);
        return () => document.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    // Handle submit
    const handleSubmit = () => {
        if (selectedReason) {
            console.log('Report submitted:', {
                reason: selectedReason,
                messageContent: messageContent
            });
            onClose();
            setSelectedReason(null);
        }
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div 
                className="fixed inset-0 bg-black/50 z-50 animate-in fade-in duration-150"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                <div
                    ref={modalRef}
                    className={cn(
                        "bg-card border border-border rounded-xl shadow-2xl w-full max-w-md pointer-events-auto",
                        "animate-in fade-in zoom-in-95 duration-150"
                    )}
                    data-testid="report-modal"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-border">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center">
                                <AlertTriangle className="w-5 h-5 text-destructive" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold">Report Message</h3>
                                <p className="text-xs text-muted-foreground">Help us keep the chat safe</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="h-8 w-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                        <p className="text-sm text-muted-foreground mb-4">
                            Select a reason for reporting this message:
                        </p>

                        {/* Report options */}
                        <div className="space-y-2">
                            {REPORT_OPTIONS.map((option) => (
                                <button
                                    key={option.id}
                                    onClick={() => setSelectedReason(option.id)}
                                    className={cn(
                                        "w-full text-left p-3 rounded-lg border transition-all",
                                        selectedReason === option.id
                                            ? "border-primary bg-primary/5"
                                            : "border-border hover:bg-muted"
                                    )}
                                    data-testid={`report-option-${option.id}`}
                                >
                                    <div className="font-medium text-sm">{option.label}</div>
                                    <div className="text-xs text-muted-foreground mt-0.5">{option.description}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-end gap-2 p-4 border-t border-border">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-sm rounded-lg hover:bg-muted transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSubmit}
                            disabled={!selectedReason}
                            className={cn(
                                "px-4 py-2 text-sm rounded-lg transition-all",
                                selectedReason
                                    ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    : "bg-muted text-muted-foreground cursor-not-allowed"
                            )}
                            data-testid="submit-report"
                        >
                            Submit Report
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};
