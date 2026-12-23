import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { IconCheck, IconClock } from '../Components/Icons';
import { ActiveBadge, AvatarInitials, RoleBadge } from '../Components/RoleBadge';
import AppLayout from '../Layouts/AppLayout';

const ROLE_SCOPE = {
    hrd: {
        summary: 'Kendali penuh atas akun pengguna, struktur organisasi, persetujuan tahap akhir, dan penggajian bulanan.',
        primaryActionLabel: 'Kelola Pengguna & Peran',
        primaryActionHref: '/users',
        permissions: [
            'Membuat, memperbarui, dan menonaktifkan akun pengguna sistem.',
            'Meninjau struktur departemen, jabatan, dan alert kontrak karyawan (Fase 2).',
            'Memproses persetujuan tahap akhir cuti, lembur, dan reimbursement (Fase 4).',
            'Menjalankan payroll bulanan dan menerbitkan slip gaji PDF (Fase 5).',
        ],
    },
    manager: {
        summary: 'Atasan langsung untuk memantau kehadiran tim divisi, memproses persetujuan tahap pertama, dan mengisi evaluasi KPI.',
        primaryActionLabel: 'Buka Profil & Keamanan',
        primaryActionHref: '/account',
        permissions: [
            'Memperbarui informasi profil dan keamanan kata sandi akun.',
            'Memantau kehadiran harian anggota divisi secara langsung (Fase 3).',
            'Meninjau pengajuan cuti, lembur, dan reimbursement tahap pertama (Fase 4).',
            'Mengisi penilaian kinerja berkala anggota tim (Fase 5).',
        ],
    },
    employee: {
        summary: 'Akses layanan mandiri karyawan untuk presensi harian, pengajuan izin, hasil evaluasi, dan slip gaji bulanan.',
        primaryActionLabel: 'Buka Profil & Keamanan',
        primaryActionHref: '/account',
        permissions: [
            'Mengelola profil akun dan memperbarui kata sandi secara mandiri.',
            'Mencatat presensi masuk dan pulang kerja WFO/WFH (Fase 3).',
            'Mengajukan cuti, lembur, dan reimbursement beserta bukti (Fase 4).',
            'Melihat skor KPI dan mengunduh slip gaji PDF bulanan (Fase 5).',
        ],
    },
};

const BUILD_PHASES = [
    { phase: 'Fase 1', name: 'Fondasi Autentikasi, RBAC, & App Shell', status: 'Aktif' },
    { phase: 'Fase 2', name: 'Core HR (Departemen, Jabatan, Karyawan, Alert Kontrak)', status: 'Berikutnya' },
    { phase: 'Fase 3', name: 'Presensi Harian WFO/WFH & Kalender Libur', status: 'Terjadwal' },
    { phase: 'Fase 4', name: 'ESS & Approval 2 Tahap (Cuti, Lembur, Reimbursement)', status: 'Terjadwal' },
    { phase: 'Fase 5', name: 'Payroll Otomatis, Slip Gaji PDF, & Evaluasi KPI', status: 'Terjadwal' },
];

function getJakartaParts(date) {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        weekday: 'short',
        hour12: false,
    }).formatToParts(date);

    const map = {};
    parts.forEach((p) => {
        map[p.type] = p.value;
    });

    return {
        hour: Number(map.hour || 0),
        minute: Number(map.minute || 0),
        second: Number(map.second || 0),
        weekday: map.weekday || 'Mon',
    };
}

function getGreeting(hour) {
    if (hour >= 4 && hour < 11) return 'Selamat pagi';
    if (hour >= 11 && hour < 15) return 'Selamat siang';
    if (hour >= 15 && hour < 18) return 'Selamat sore';
    return 'Selamat malam';
}

export default function Dashboard({ stats, recentUsers = [], serverTime }) {
    const { auth } = usePage().props;
    const user = auth.user;
    const scope = ROLE_SCOPE[user.role] || ROLE_SCOPE.employee;

    const [now, setNow] = useState(() => new Date(serverTime));

    useEffect(() => {
        const timer = setInterval(() => {
            setNow((prev) => new Date(prev.getTime() + 1000));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const jakarta = getJakartaParts(now);
    const greeting = getGreeting(jakarta.hour);
    const firstName = user.name.split(' ')[0];

    const formattedTime = new Intl.DateTimeFormat('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Asia/Jakarta',
    }).format(now);

    const formattedDate = new Intl.DateTimeFormat('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Asia/Jakarta',
    }).format(now);

    const isWeekend = jakarta.weekday === 'Sat' || jakarta.weekday === 'Sun';
    const minutesNow = jakarta.hour * 60 + jakarta.minute;
    const workStart = 8 * 60;
    const workEnd = 17 * 60;
    const isWorkingHours = !isWeekend && minutesNow >= workStart && minutesNow <= workEnd;
    const workdayPercent = isWeekend
        ? 0
        : Math.max(0, Math.min(100, Math.round(((minutesNow - workStart) / (workEnd - workStart)) * 100)));

    const roleChartData = [
        { name: 'HRD', jumlah: stats.hrd, color: '#0F766E' },
        { name: 'Manager', jumlah: stats.manager, color: '#D97706' },
        { name: 'Karyawan', jumlah: stats.employee, color: '#334E47' },
    ];

    return (
        <AppLayout
            title="Dashboard"
            subtitle="Ringkasan operasional kantor, komposisi akun aktif, dan status kesiapan modul NusaHR."
        >
            <Head title="Dashboard" />

            {/* Dark Executive Focal Command Card */}
            <section className="animate-enter relative overflow-hidden rounded-2xl border border-[var(--focal-border)] bg-[var(--surface-focal)] p-6 text-[var(--focal-ink)] shadow-lg sm:p-8">
                <svg
                    viewBox="0 0 360 360"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 text-[#245A4E] opacity-55"
                >
                    <circle cx="180" cy="180" r="165" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="180" cy="180" r="115" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="180" cy="180" r="65" stroke="currentColor" strokeWidth="1.2" />
                </svg>

                <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                    <div className="space-y-3 lg:col-span-7">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--focal-border)] bg-[var(--surface-focal-elevated)] px-2.5 py-1 text-xs font-semibold text-[var(--focal-ink)]">
                                <span
                                    aria-hidden="true"
                                    className={`h-2 w-2 rounded-full ${isWorkingHours ? 'bg-[#34D399]' : 'bg-[#FBBF24]'}`}
                                />
                                {isWorkingHours ? 'Jam Kerja Aktif' : isWeekend ? 'Akhir Pekan' : 'Di Luar Jam Kerja'}
                            </span>
                            <span className="text-xs font-medium text-[var(--focal-muted)]">{formattedDate}</span>
                        </div>

                        <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                            {greeting}, {firstName}.
                        </h2>
                        <p className="max-w-xl text-sm leading-relaxed text-[var(--focal-muted)]">
                            {scope.summary}
                        </p>

                        <div className="pt-2">
                            <Link
                                href={scope.primaryActionHref}
                                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--accent-cta)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-on-cta)] shadow-sm transition-colors duration-150 hover:bg-[var(--accent-cta-hover)]"
                            >
                                {scope.primaryActionLabel}
                            </Link>
                        </div>
                    </div>

                    <div className="rounded-xl border border-[var(--focal-border)] bg-[var(--surface-focal-elevated)]/90 p-5 lg:col-span-5">
                        <div className="flex items-center justify-between text-xs font-medium text-[var(--focal-muted)]">
                            <span className="inline-flex items-center gap-1.5">
                                <IconClock className="h-4 w-4 text-[var(--accent-highlight)]" />
                                <span>Waktu Kantor (WIB)</span>
                            </span>
                            <span className="font-mono-tabular">08:00 - 17:00</span>
                        </div>

                        <p className="mt-2 font-mono-tabular text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                            {formattedTime}
                        </p>

                        <div className="mt-4">
                            <div className="flex items-center justify-between text-xs text-[var(--focal-muted)]">
                                <span>Progres hari kerja</span>
                                <span className="font-mono-tabular font-semibold text-white">{workdayPercent}%</span>
                            </div>
                            <div
                                role="progressbar"
                                aria-valuenow={workdayPercent}
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-label="Progres jam kerja hari ini"
                                className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#091C18]"
                            >
                                <div
                                    className="h-full rounded-full bg-[var(--accent-highlight)] transition-[width] duration-300"
                                    style={{ width: `${workdayPercent}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Asymmetric Operational Split: Real MySQL Chart + Role Permissions */}
            <section className="animate-enter-delay-1 mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Real Recharts Distribution */}
                <div className="surface-card rounded-2xl p-6 lg:col-span-7">
                    <div className="flex flex-col gap-1 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                                Distribusi Akun per Peran
                            </h2>
                            <p className="text-xs text-[var(--ink-muted)]">
                                Jumlah akun aktual pada tabel users basis data MySQL.
                            </p>
                        </div>
                        <span className="font-mono-tabular text-xs font-semibold text-[var(--brand-text)]">
                            Total {stats.total} akun
                        </span>
                    </div>

                    <div className="mt-5 h-48 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={roleChartData} layout="vertical" margin={{ top: 4, right: 20, left: 4, bottom: 4 }}>
                                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--ink-muted)' }} axisLine={false} tickLine={false} />
                                <YAxis type="category" dataKey="name" width={82} tick={{ fontSize: 13, fontWeight: 600, fill: 'var(--ink-primary)' }} axisLine={false} tickLine={false} />
                                <Tooltip
                                    cursor={{ fill: 'var(--surface-subtle)' }}
                                    contentStyle={{
                                        backgroundColor: 'var(--surface-card)',
                                        borderColor: 'var(--border-hairline)',
                                        borderRadius: '12px',
                                        color: 'var(--ink-primary)',
                                        fontSize: '13px',
                                    }}
                                    formatter={(value) => [`${value} akun`, 'Jumlah']}
                                />
                                <Bar dataKey="jumlah" radius={[0, 8, 8, 0]} barSize={26}>
                                    {roleChartData.map((entry) => (
                                        <Cell key={entry.name} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-[var(--border-hairline)] pt-4">
                        <div className="rounded-xl bg-[var(--surface-subtle)] px-3.5 py-3">
                            <dt className="text-xs font-medium text-[var(--ink-muted)]">Total Akun</dt>
                            <dd className="mt-1 font-mono-tabular text-xl font-bold text-[var(--ink-primary)]">
                                {stats.total}
                            </dd>
                        </div>
                        <div className="rounded-xl bg-[var(--status-success-bg)] px-3.5 py-3">
                            <dt className="text-xs font-medium text-[var(--status-success-text)]">Aktif</dt>
                            <dd className="mt-1 font-mono-tabular text-xl font-bold text-[var(--status-success-text)]">
                                {stats.active}
                            </dd>
                        </div>
                        <div className="rounded-xl bg-[var(--surface-subtle)] px-3.5 py-3">
                            <dt className="text-xs font-medium text-[var(--ink-muted)]">Nonaktif</dt>
                            <dd className="mt-1 font-mono-tabular text-xl font-bold text-[var(--ink-secondary)]">
                                {stats.inactive}
                            </dd>
                        </div>
                    </dl>
                </div>

                {/* Role Permissions Panel */}
                <div className="surface-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
                    <div>
                        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
                            <div>
                                <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                                    Hak Akses Anda
                                </h2>
                                <p className="text-xs text-[var(--ink-muted)]">
                                    Wewenang sesuai peran RBAC yang sedang aktif.
                                </p>
                            </div>
                            <RoleBadge role={user.role} label={user.role_label} />
                        </div>

                        <ul className="mt-4 space-y-3 text-sm text-[var(--ink-secondary)]">
                            {scope.permissions.map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                    <span
                                        aria-hidden="true"
                                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[var(--brand-primary-soft)] text-[var(--brand-text)]"
                                    >
                                        <IconCheck className="h-3.5 w-3.5" />
                                    </span>
                                    <span className="leading-snug">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                        <Link
                            href="/account"
                            className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface-page)] px-4 text-sm font-semibold text-[var(--ink-primary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)]"
                        >
                            Kelola Profil &amp; Kata Sandi
                        </Link>
                    </div>
                </div>
            </section>

            {/* Bottom Section: Recent Accounts (HRD) + Phase Timeline */}
            <section className="animate-enter-delay-2 mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {user.role === 'hrd' && (
                    <div className="surface-card rounded-2xl lg:col-span-7">
                        <div className="flex flex-col gap-2 border-b border-[var(--border-hairline)] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                                    Akun Pengguna Terbaru
                                </h2>
                                <p className="text-xs text-[var(--ink-muted)]">
                                    5 akun terakhir yang tercatat di basis data MySQL.
                                </p>
                            </div>
                            <Link
                                href="/users"
                                className="inline-flex min-h-11 items-center rounded-xl border border-[var(--border-strong)] px-3.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)]"
                            >
                                Lihat semua
                            </Link>
                        </div>

                        {recentUsers.length === 0 ? (
                            <div className="px-6 py-10 text-center">
                                <p className="text-sm font-semibold text-[var(--ink-primary)]">Belum ada akun pengguna tercatat.</p>
                                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                                    Tambahkan akun baru melalui halaman Pengguna &amp; Peran.
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                                    <thead>
                                        <tr className="border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)]/70 text-xs font-semibold text-[var(--ink-muted)]">
                                            <th className="px-6 py-3">Pengguna</th>
                                            <th className="px-4 py-3">Peran</th>
                                            <th className="px-4 py-3">Status</th>
                                            <th className="px-6 py-3 text-right">Terdaftar</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[var(--border-hairline)]">
                                        {recentUsers.map((item) => (
                                            <tr key={item.id} className="transition-colors duration-150 hover:bg-[var(--surface-page)]">
                                                <td className="px-6 py-3.5">
                                                    <div className="flex items-center gap-3">
                                                        <AvatarInitials name={item.name} role={item.role} size="sm" />
                                                        <div className="min-w-0">
                                                            <p className="truncate font-semibold text-[var(--ink-primary)]">{item.name}</p>
                                                            <p className="truncate font-mono-tabular text-xs text-[var(--ink-muted)]">{item.email}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3.5">
                                                    <RoleBadge role={item.role} label={item.role_label} />
                                                </td>
                                                <td className="px-4 py-3.5">
                                                    <ActiveBadge active={item.is_active} />
                                                </td>
                                                <td className="px-6 py-3.5 text-right font-mono-tabular text-xs text-[var(--ink-secondary)]">
                                                    {item.created_at}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                <div className={`surface-card rounded-2xl p-6 ${user.role === 'hrd' ? 'lg:col-span-5' : 'lg:col-span-12'}`}>
                    <div className="border-b border-[var(--border-hairline)] pb-4">
                        <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                            Peta Jalan Modul NusaHR
                        </h2>
                        <p className="mt-1 text-xs text-[var(--ink-muted)]">
                            Status ketersediaan modul operasional sesuai rencana proyek.
                        </p>
                    </div>

                    <ol className="mt-4 space-y-3">
                        {BUILD_PHASES.map((row) => {
                            const isActive = row.status === 'Aktif';
                            const isNext = row.status === 'Berikutnya';
                            return (
                                <li
                                    key={row.phase}
                                    className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 ${
                                        isActive
                                            ? 'border-[var(--status-success-border)] bg-[var(--status-success-bg)]/60'
                                            : 'border-[var(--border-hairline)] bg-[var(--surface-page)]'
                                    }`}
                                >
                                    <div className="min-w-0">
                                        <p className="font-mono-tabular text-[11px] font-semibold text-[var(--brand-text)]">
                                            {row.phase}
                                        </p>
                                        <p className="mt-0.5 text-sm font-medium text-[var(--ink-primary)]">
                                            {row.name}
                                        </p>
                                    </div>
                                    <span
                                        className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                                            isActive
                                                ? 'border-[var(--status-success-border)] bg-[var(--status-success-bg)] text-[var(--status-success-text)]'
                                                : isNext
                                                  ? 'border-[var(--status-warning-border)] bg-[var(--status-warning-bg)] text-[var(--status-warning-text)]'
                                                  : 'border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-muted)]'
                                        }`}
                                    >
                                        {row.status}
                                    </span>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </section>
        </AppLayout>
    );
}
