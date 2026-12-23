import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import BrandMark from '../Components/BrandMark';
import {
    IconApproval,
    IconBuilding,
    IconCalendar,
    IconClock,
    IconClose,
    IconDashboard,
    IconLogout,
    IconMenu,
    IconPayroll,
    IconSidebarToggle,
    IconUserCircle,
    IconUsers,
} from '../Components/Icons';
import { AvatarInitials, RoleBadge } from '../Components/RoleBadge';
import ThemeToggle from '../Components/ThemeToggle';
import Toast from '../Components/Toast';

export default function AppLayout({ title, subtitle, actions, children }) {
    const { auth, flash, app } = usePage().props;
    const { url } = usePage();
    const user = auth?.user;

    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);
    const mobileTriggerRef = useRef(null);
    const mobileCloseRef = useRef(null);

    useEffect(() => {
        try {
            setCollapsed(localStorage.getItem('nusahr_sidebar_collapsed') === '1');
        } catch {
            // Ignore storage errors
        }
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [url]);

    useEffect(() => {
        if (!mobileOpen) return undefined;

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                setMobileOpen(false);
                mobileTriggerRef.current?.focus();
            }
        }

        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
        mobileCloseRef.current?.focus();

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [mobileOpen]);

    function toggleCollapse() {
        const next = !collapsed;
        setCollapsed(next);
        try {
            localStorage.setItem('nusahr_sidebar_collapsed', next ? '1' : '0');
        } catch {
            // Ignore storage errors
        }
    }

    function closeMobileDrawer() {
        setMobileOpen(false);
        mobileTriggerRef.current?.focus();
    }

    function handleLogout() {
        setLoggingOut(true);
        router.post('/logout', {}, {
            onFinish: () => setLoggingOut(false),
        });
    }

    const todayLabel = new Intl.DateTimeFormat('id-ID', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'Asia/Jakarta',
    }).format(new Date());

    const activeGroups = [
        {
            heading: 'Ruang Kerja',
            items: [
                {
                    label: 'Dashboard',
                    href: '/dashboard',
                    active: url === '/dashboard' || url.startsWith('/dashboard?'),
                    icon: IconDashboard,
                },
            ],
        },
        ...(user?.role === 'hrd'
            ? [
                  {
                      heading: 'Administrasi',
                      items: [
                          {
                              label: 'Pengguna & Peran',
                              href: '/users',
                              active: url === '/users' || url.startsWith('/users?') || url.startsWith('/users/'),
                              icon: IconUsers,
                          },
                      ],
                  },
              ]
            : []),
        {
            heading: 'Preferensi',
            items: [
                {
                    label: 'Profil & Keamanan',
                    href: '/account',
                    active: url === '/account' || url.startsWith('/account/'),
                    icon: IconUserCircle,
                },
            ],
        },
    ];

    // TODO: Aktifkan rute modul Core HR, Presensi, Pengajuan, dan Payroll pada Fase 2 sampai Fase 5.
    const upcomingModules = [
        { label: 'Core HR & Karyawan', phase: 'Fase 2', icon: IconBuilding },
        { label: 'Presensi Harian', phase: 'Fase 3', icon: IconClock },
        { label: 'Cuti & Approval', phase: 'Fase 4', icon: IconApproval },
        { label: 'Payroll & KPI', phase: 'Fase 5', icon: IconPayroll },
    ];

    function renderNavigation({ isCollapsed }) {
        return (
            <nav
                id="sidebar-nav"
                aria-label="Navigasi utama"
                className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-5"
            >
                {activeGroups.map((group) => (
                    <div key={group.heading}>
                        {!isCollapsed && (
                            <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-[var(--sidebar-muted)] uppercase">
                                {group.heading}
                            </p>
                        )}
                        <ul className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            aria-current={item.active ? 'page' : undefined}
                                            aria-label={isCollapsed ? item.label : undefined}
                                            title={isCollapsed ? item.label : undefined}
                                            className={`group relative flex min-h-11 items-center rounded-xl px-3 text-sm transition-colors duration-150 ${
                                                isCollapsed ? 'justify-center px-0' : 'gap-3'
                                            } ${
                                                item.active
                                                    ? 'bg-[var(--surface-sidebar-active)] font-semibold text-white'
                                                    : 'font-medium text-[var(--sidebar-muted)] hover:bg-[var(--surface-sidebar-hover)] hover:text-white'
                                            }`}
                                        >
                                            {item.active && (
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute inset-y-2.5 left-0 w-1 rounded-r-full bg-[var(--accent-highlight)]"
                                                />
                                            )}
                                            <Icon
                                                className={`h-5 w-5 shrink-0 ${
                                                    item.active ? 'text-[var(--accent-highlight)]' : ''
                                                }`}
                                            />
                                            {!isCollapsed && <span className="truncate">{item.label}</span>}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}

                {!isCollapsed && (
                    <div className="border-t border-[var(--sidebar-border)] pt-5">
                        <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-[var(--sidebar-muted)] uppercase">
                            Modul Segera Hadir
                        </p>
                        <ul className="space-y-1">
                            {upcomingModules.map((mod) => {
                                const Icon = mod.icon;
                                return (
                                    <li key={mod.label}>
                                        <div
                                            aria-disabled="true"
                                            className="flex min-h-10 items-center justify-between gap-2 rounded-xl px-3 text-sm text-[var(--sidebar-muted)]/75"
                                        >
                                            <span className="flex min-w-0 items-center gap-3">
                                                <Icon className="h-4 w-4 shrink-0" />
                                                <span className="truncate">{mod.label}</span>
                                            </span>
                                            <span className="shrink-0 rounded-md border border-[var(--sidebar-border)] bg-[var(--surface-sidebar-hover)] px-1.5 py-0.5 font-mono-tabular text-[10px] font-medium text-[var(--sidebar-muted)]">
                                                {mod.phase}
                                            </span>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                )}
            </nav>
        );
    }

    return (
        <div className="flex min-h-screen bg-[var(--surface-page)] text-[var(--ink-primary)]">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[var(--brand-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
            >
                Lewati ke konten utama
            </a>

            {/* Deep Forest Executive Desktop Sidebar */}
            <aside
                className={`hidden shrink-0 flex-col border-r border-[var(--sidebar-border)] bg-[var(--surface-sidebar)] text-[var(--sidebar-ink)] transition-[width] duration-200 lg:flex ${
                    collapsed ? 'w-[80px]' : 'w-68'
                }`}
            >
                <div
                    className={`flex h-18 items-center border-b border-[var(--sidebar-border)] px-3 ${
                        collapsed ? 'justify-center' : 'justify-between px-4'
                    }`}
                >
                    <Link
                        href="/dashboard"
                        aria-label="Beranda NusaHR"
                        className="inline-flex min-h-11 items-center rounded-xl"
                    >
                        <BrandMark compact={collapsed} tone="dark" />
                    </Link>
                    {!collapsed && (
                        <button
                            type="button"
                            onClick={toggleCollapse}
                            aria-expanded={!collapsed}
                            aria-controls="sidebar-nav"
                            aria-label="Ciutkan bilah samping"
                            title="Ciutkan bilah samping"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[var(--sidebar-muted)] transition-colors duration-150 hover:bg-[var(--surface-sidebar-hover)] hover:text-white"
                        >
                            <IconSidebarToggle collapsed={false} />
                        </button>
                    )}
                </div>

                {collapsed && (
                    <div className="flex justify-center border-b border-[var(--sidebar-border)] py-2">
                        <button
                            type="button"
                            onClick={toggleCollapse}
                            aria-expanded={!collapsed}
                            aria-controls="sidebar-nav"
                            aria-label="Perluas bilah samping"
                            title="Perluas bilah samping"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[var(--sidebar-muted)] transition-colors duration-150 hover:bg-[var(--surface-sidebar-hover)] hover:text-white"
                        >
                            <IconSidebarToggle collapsed />
                        </button>
                    </div>
                )}

                {renderNavigation({ isCollapsed: collapsed })}

                <div className="border-t border-[var(--sidebar-border)] p-3">
                    {!collapsed && user && (
                        <div className="mb-2.5 flex items-center gap-2.5 rounded-xl bg-[var(--surface-sidebar-hover)] px-3 py-2.5">
                            <AvatarInitials name={user.name} role={user.role} size="sm" />
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-semibold text-white">{user.name}</p>
                                <p className="truncate text-[11px] text-[var(--sidebar-muted)]">{user.role_label}</p>
                            </div>
                        </div>
                    )}
                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        aria-label={collapsed ? 'Keluar dari sesi' : undefined}
                        title={collapsed ? 'Keluar' : undefined}
                        className={`flex min-h-11 w-full items-center rounded-xl px-3 text-sm font-medium text-[var(--sidebar-muted)] transition-colors duration-150 hover:bg-[#3A171A] hover:text-[#FECACA] disabled:opacity-60 ${
                            collapsed ? 'justify-center px-0' : 'gap-3'
                        }`}
                    >
                        <IconLogout className="h-5 w-5 shrink-0" />
                        {!collapsed && <span>{loggingOut ? 'Mengakhiri sesi...' : 'Keluar Sesi'}</span>}
                    </button>
                </div>
            </aside>

            {/* Mobile Drawer */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-50 flex lg:hidden"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            closeMobileDrawer();
                        }
                    }}
                >
                    <div className="fixed inset-0 bg-[#05100D]/75" aria-hidden="true" />
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Menu navigasi seluler"
                        className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-[var(--sidebar-border)] bg-[var(--surface-sidebar)] text-[var(--sidebar-ink)] shadow-2xl"
                    >
                        <div className="flex h-18 items-center justify-between border-b border-[var(--sidebar-border)] px-4">
                            <BrandMark tone="dark" />
                            <button
                                ref={mobileCloseRef}
                                type="button"
                                onClick={closeMobileDrawer}
                                aria-label="Tutup menu navigasi"
                                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[var(--sidebar-muted)] transition-colors duration-150 hover:bg-[var(--surface-sidebar-hover)] hover:text-white"
                            >
                                <IconClose />
                            </button>
                        </div>

                        {renderNavigation({ isCollapsed: false })}

                        <div className="border-t border-[var(--sidebar-border)] p-3">
                            <button
                                type="button"
                                onClick={handleLogout}
                                disabled={loggingOut}
                                className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-[var(--sidebar-muted)] transition-colors duration-150 hover:bg-[#3A171A] hover:text-[#FECACA] disabled:opacity-60"
                            >
                                <IconLogout className="h-5 w-5 shrink-0" />
                                <span>{loggingOut ? 'Mengakhiri sesi...' : 'Keluar Sesi'}</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Column */}
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex h-18 items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--surface-card)]/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
                    <div className="flex min-w-0 items-center gap-3">
                        <button
                            ref={mobileTriggerRef}
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Buka menu navigasi"
                            aria-expanded={mobileOpen}
                            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] lg:hidden"
                        >
                            <IconMenu />
                        </button>
                        <div className="min-w-0">
                            <p className="truncate text-xs font-medium text-[var(--ink-muted)]">
                                {app?.company || 'PT Nusantara Digital Solusi'}
                            </p>
                            <p className="truncate text-sm font-semibold text-[var(--ink-primary)]">
                                {title || 'Dashboard'}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <div className="hidden items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-page)] px-3.5 py-2 text-xs font-medium text-[var(--ink-secondary)] md:inline-flex">
                            <IconCalendar className="h-4 w-4 text-[var(--brand-text)]" />
                            <span className="font-mono-tabular">{todayLabel}</span>
                        </div>

                        <ThemeToggle />

                        {user && (
                            <Link
                                href="/account"
                                className="flex min-h-11 items-center gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] px-2.5 py-1.5 transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]"
                            >
                                <AvatarInitials name={user.name} role={user.role} size="sm" />
                                <span className="hidden min-w-0 text-left sm:block">
                                    <span className="block max-w-[140px] truncate text-sm font-semibold leading-tight text-[var(--ink-primary)]">
                                        {user.name}
                                    </span>
                                    <span className="block text-xs text-[var(--ink-muted)]">
                                        {user.role_label}
                                    </span>
                                </span>
                            </Link>
                        )}
                    </div>
                </header>

                <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
                    {(title || actions) && (
                        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2.5">
                                    <h1 className="font-display text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                                        {title}
                                    </h1>
                                    {user && <RoleBadge role={user.role} label={user.role_label} />}
                                </div>
                                {subtitle && (
                                    <p className="mt-1.5 max-w-2xl text-sm text-[var(--ink-secondary)]">
                                        {subtitle}
                                    </p>
                                )}
                            </div>
                            {actions && <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div>}
                        </div>
                    )}

                    {children}
                </main>

                <footer className="border-t border-[var(--border-hairline)] bg-[var(--surface-card)] px-4 py-4 text-xs text-[var(--ink-muted)] sm:px-6 lg:px-8">
                    <div className="mx-auto flex max-w-6xl flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                        <span>NusaHR, Portal Sumber Daya Manusia PT Nusantara Digital Solusi.</span>
                        <span className="font-mono-tabular">Fase 1: Fondasi Autentikasi &amp; RBAC</span>
                    </div>
                </footer>
            </div>

            <Toast success={flash?.success} error={flash?.error} />
        </div>
    );
}
