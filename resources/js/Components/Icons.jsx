export function IconDashboard({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <rect x="2.75" y="2.75" width="6" height="7.5" rx="1.5" />
            <rect x="11.25" y="2.75" width="6" height="4.5" rx="1.5" />
            <rect x="11.25" y="9.75" width="6" height="7.5" rx="1.5" />
            <rect x="2.75" y="12.75" width="6" height="4.5" rx="1.5" />
        </svg>
    );
}

export function IconUsers({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <circle cx="7.5" cy="6.5" r="2.75" />
            <path d="M2.75 16.25c0-2.5 2.1-4.25 4.75-4.25s4.75 1.75 4.75 4.25" />
            <circle cx="14" cy="7.5" r="2" />
            <path d="M13.5 12.25c2.05.2 3.75 1.65 3.75 3.75" />
        </svg>
    );
}

export function IconUserCircle({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <circle cx="10" cy="10" r="7.5" />
            <circle cx="10" cy="7.75" r="2.25" />
            <path d="M5.5 15.5c1-2 2.6-3 4.5-3s3.5 1 4.5 3" />
        </svg>
    );
}

export function IconBuilding({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M3.5 17.25h13" />
            <path d="M5 17.25V4.25A1.25 1.25 0 0 1 6.25 3h7.5A1.25 1.25 0 0 1 15 4.25v13" />
            <path d="M8 6.5h1M11 6.5h1M8 9.75h1M11 9.75h1M8.75 17.25v-3.5h2.5v3.5" />
        </svg>
    );
}

export function IconClock({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <circle cx="10" cy="10" r="7.25" />
            <path d="M10 6v4.25l2.75 1.75" />
        </svg>
    );
}

export function IconApproval({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <rect x="3.5" y="3" width="13" height="14" rx="1.75" />
            <path d="M7 10.25l2 2 4-4.25" />
        </svg>
    );
}

export function IconPayroll({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <rect x="2.75" y="4.5" width="14.5" height="11" rx="1.75" />
            <path d="M2.75 8.25h14.5" />
            <path d="M6 12.25h3.5" />
        </svg>
    );
}

export function IconSun({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <circle cx="10" cy="10" r="3.25" />
            <path d="M10 2.5v1.75M10 15.75v1.75M2.5 10h1.75M15.75 10h1.75M4.7 4.7l1.25 1.25M14.05 14.05l1.25 1.25M15.3 4.7l-1.25 1.25M5.95 14.05L4.7 15.3" />
        </svg>
    );
}

export function IconMoon({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M15.5 11.75A6.25 6.25 0 0 1 8.25 4.5a6.25 6.25 0 1 0 7.25 7.25Z" />
        </svg>
    );
}

export function IconSidebarToggle({ className = 'h-5 w-5', collapsed = false }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <rect x="2.75" y="3.25" width="14.5" height="13.5" rx="1.75" />
            <path d="M7.5 3.25v13.5" />
            {collapsed ? <path d="M11 8l2 2-2 2" /> : <path d="M13 8l-2 2 2 2" />}
        </svg>
    );
}

export function IconMenu({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M3.25 5.5h13.5M3.25 10h13.5M3.25 14.5h13.5" />
        </svg>
    );
}

export function IconClose({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M5 5l10 10M15 5L5 15" />
        </svg>
    );
}

export function IconLogout({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M7.75 16.5H4.5A1.5 1.5 0 0 1 3 15V5a1.5 1.5 0 0 1 1.5-1.5h3.25" />
            <path d="M12.75 13.5L16.5 10l-3.75-3.5" />
            <path d="M16.5 10H8" />
        </svg>
    );
}

export function IconSearch({ className = 'h-4 w-4' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <circle cx="8.75" cy="8.75" r="5.5" />
            <path d="M16.75 16.75l-3.6-3.6" />
        </svg>
    );
}

export function IconPlus({ className = 'h-4 w-4' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M10 4.25v11.5M4.25 10h11.5" />
        </svg>
    );
}

export function IconEye({ className = 'h-4 w-4', off = false }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M2.5 10s2.75-5 7.5-5 7.5 5 7.5 5-2.75 5-7.5 5-7.5-5-7.5-5Z" />
            <circle cx="10" cy="10" r="2.25" />
            {off && <path d="M3.5 3.5l13 13" />}
        </svg>
    );
}

export function IconShield({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M10 2.75L4 5.25v4.25c0 3.75 2.55 6.85 6 7.75 3.45-.9 6-4 6-7.75V5.25L10 2.75Z" />
            <path d="M7.5 10l1.75 1.75L12.75 8" />
        </svg>
    );
}

export function IconCheck({ className = 'h-4 w-4' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M4.5 10.5l3.5 3.5 7.5-8" />
        </svg>
    );
}

export function IconKey({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <circle cx="7.25" cy="10.25" r="3.5" />
            <path d="M10.5 10.25h6.75M14.75 10.25v2.5M17.25 10.25v2" />
        </svg>
    );
}

export function IconMail({ className = 'h-4 w-4' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <rect x="2.75" y="4.5" width="14.5" height="11" rx="1.75" />
            <path d="M3.5 5.75L10 10.5l6.5-4.75" />
        </svg>
    );
}

export function IconCalendar({ className = 'h-4 w-4' }) {
    return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <rect x="3" y="4.25" width="14" height="12.5" rx="1.75" />
            <path d="M3 8.25h14M6.75 2.75v3M13.25 2.75v3" />
        </svg>
    );
}
