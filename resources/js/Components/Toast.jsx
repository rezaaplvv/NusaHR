import { useEffect, useState } from 'react';
import { IconClose } from './Icons';

export default function Toast({ success, error }) {
    const [visible, setVisible] = useState(false);
    const [payload, setPayload] = useState(null);

    useEffect(() => {
        if (error) {
            setPayload({ type: 'error', message: error });
            setVisible(true);
        } else if (success) {
            setPayload({ type: 'success', message: success });
            setVisible(true);
        } else {
            setVisible(false);
        }
    }, [success, error]);

    useEffect(() => {
        if (!visible) return undefined;
        const timer = setTimeout(() => setVisible(false), 5000);
        return () => clearTimeout(timer);
    }, [visible, payload]);

    if (!visible || !payload) {
        return null;
    }

    const isError = payload.type === 'error';

    return (
        <div
            role={isError ? 'alert' : 'status'}
            aria-live={isError ? 'assertive' : 'polite'}
            className={`fixed right-4 bottom-4 z-50 flex max-w-md items-center gap-3 rounded-xl border px-4 py-3 shadow-lg ${
                isError
                    ? 'border-[var(--status-danger-border)] bg-[var(--status-danger-bg)] text-[var(--status-danger-text)]'
                    : 'border-[var(--status-success-border)] bg-[var(--status-success-bg)] text-[var(--status-success-text)]'
            }`}
        >
            <p className="text-sm font-medium leading-snug">{payload.message}</p>
            <button
                type="button"
                onClick={() => setVisible(false)}
                aria-label="Tutup notifikasi"
                className="ml-auto inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md opacity-80 transition-opacity duration-150 hover:opacity-100"
            >
                <IconClose className="h-4 w-4" />
            </button>
        </div>
    );
}
