export default function BrandMark({ compact = false, tone = 'auto' }) {
    const isDarkSurface = tone === 'dark';

    return (
        <span className="inline-flex items-center gap-3 select-none">
            <span
                className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E] to-[#0B4F4A] text-white shadow-sm ring-1 ring-white/15"
                aria-hidden="true"
            >
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                        d="M6.5 17.5V6.5L15.5 17.5V6.5"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <circle cx="17.5" cy="6.5" r="2" fill="#F59E0B" />
                </svg>
            </span>
            {!compact && (
                <span className="flex flex-col leading-tight">
                    <span
                        className={`font-display text-lg font-semibold tracking-tight ${
                            isDarkSurface ? 'text-[var(--sidebar-ink)]' : 'text-[var(--ink-primary)]'
                        }`}
                    >
                        NusaHR
                    </span>
                    <span
                        className={`text-[11px] font-medium ${
                            isDarkSurface ? 'text-[var(--sidebar-muted)]' : 'text-[var(--ink-muted)]'
                        }`}
                    >
                        Human Resource Suite
                    </span>
                </span>
            )}
        </span>
    );
}
