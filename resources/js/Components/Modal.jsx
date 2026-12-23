import { useEffect, useRef } from 'react';
import { IconClose } from './Icons';

export default function Modal({ open, onClose, title, description, children }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        if (!open) return undefined;

        const previouslyFocused = document.activeElement;

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                onClose();
            }
        }

        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';

        const focusTarget = dialogRef.current?.querySelector('input, select, textarea, button');
        focusTarget?.focus();

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
            if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
                previouslyFocused.focus();
            }
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061310]/70 p-4 backdrop-blur-[2px]"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                className="animate-modal-in w-full max-w-lg rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 shadow-2xl"
            >
                <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
                    <div>
                        <h2 id="modal-title" className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                            {title}
                        </h2>
                        {description && (
                            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                                {description}
                            </p>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup dialog"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[var(--ink-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
                    >
                        <IconClose className="h-5 w-5" />
                    </button>
                </div>
                <div className="mt-5">{children}</div>
            </div>
        </div>
    );
}
