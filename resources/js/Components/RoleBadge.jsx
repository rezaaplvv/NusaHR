const ROLE_STYLES = {
    hrd: 'bg-[var(--status-info-bg)] text-[var(--status-info-text)] border-[var(--status-info-border)]',
    manager: 'bg-[var(--status-warning-bg)] text-[var(--status-warning-text)] border-[var(--status-warning-border)]',
    employee: 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] border-[var(--border-hairline)]',
};

const AVATAR_STYLES = {
    hrd: 'bg-[#0F766E] text-white',
    manager: 'bg-[#B45309] text-white',
    employee: 'bg-[#334E47] text-white',
};

const ROLE_LABELS = {
    hrd: 'HRD / Admin',
    manager: 'Manager Divisi',
    employee: 'Karyawan',
};

export function getInitials(name = '') {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'U';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function AvatarInitials({ name, role = 'employee', size = 'md' }) {
    const sizes = {
        sm: 'h-8 w-8 text-xs rounded-lg',
        md: 'h-9 w-9 text-xs rounded-xl',
        lg: 'h-14 w-14 text-lg rounded-2xl',
    };

    return (
        <span
            aria-hidden="true"
            className={`inline-flex shrink-0 items-center justify-center font-bold tracking-tight ${sizes[size] || sizes.md} ${
                AVATAR_STYLES[role] || AVATAR_STYLES.employee
            }`}
        >
            {getInitials(name)}
        </span>
    );
}

export function RoleBadge({ role, label }) {
    const style = ROLE_STYLES[role] || ROLE_STYLES.employee;
    const text = label || ROLE_LABELS[role] || role;

    return (
        <span className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${style}`}>
            {text}
        </span>
    );
}

export function ActiveBadge({ active }) {
    if (active) {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--status-success-border)] bg-[var(--status-success-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-success-text)]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
                Aktif
            </span>
        );
    }

    return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--status-danger-border)] bg-[var(--status-danger-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-danger-text)]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
            Nonaktif
        </span>
    );
}
