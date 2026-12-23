import { Head, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import BrandMark from '../../Components/BrandMark';
import { IconCheck, IconClock, IconEye, IconKey, IconMail, IconShield } from '../../Components/Icons';
import ThemeToggle from '../../Components/ThemeToggle';
import Toast from '../../Components/Toast';

const ROLE_HIGHLIGHTS = [
    {
        title: 'HRD / Admin',
        detail: 'Kelola akun, data karyawan, persetujuan tahap akhir, dan penggajian bulanan.',
    },
    {
        title: 'Manager Divisi',
        detail: 'Pantau kehadiran tim divisi, tinjau pengajuan tahap pertama, dan nilai KPI.',
    },
    {
        title: 'Karyawan',
        detail: 'Presensi harian WFO/WFH, ajukan cuti atau lembur, dan unduh slip gaji PDF.',
    },
];

export default function Login({ demoAccounts = [] }) {
    const { flash } = usePage().props;
    const [showPassword, setShowPassword] = useState(false);
    const [selectedDemo, setSelectedDemo] = useState('');

    const { data, setData, post, processing, errors, clearErrors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function handleSubmit(event) {
        event.preventDefault();
        post('/login', {
            onFinish: () => setData('password', ''),
        });
    }

    function fillDemoAccount(email) {
        clearErrors();
        setSelectedDemo(email);
        setData({
            email,
            password: 'password',
            remember: false,
        });
    }

    return (
        <div className="min-h-screen bg-[var(--surface-page)] text-[var(--ink-primary)] lg:grid lg:grid-cols-12">
            <Head title="Masuk" />

            {/* Left Executive Forest Showcase Panel */}
            <aside className="relative hidden overflow-hidden bg-[var(--surface-sidebar)] px-10 py-10 text-[var(--sidebar-ink)] lg:col-span-5 lg:flex lg:flex-col lg:justify-between xl:px-14">
                <svg
                    viewBox="0 0 420 420"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 text-[#1E5247] opacity-65"
                >
                    <circle cx="210" cy="210" r="195" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="210" cy="210" r="145" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="210" cy="210" r="95" stroke="currentColor" strokeWidth="1.2" />
                </svg>

                <div className="relative z-10">
                    <BrandMark tone="dark" />

                    <div className="mt-12 space-y-4">
                        <p className="text-xs font-semibold tracking-wider text-[var(--accent-highlight)] uppercase">
                            PT Nusantara Digital Solusi
                        </p>
                        <h1 className="font-display text-3xl leading-[1.18] font-semibold tracking-tight text-white xl:text-4xl">
                            Satu ruang kerja terpadu untuk presensi, persetujuan, dan penggajian kantor.
                        </h1>
                        <p className="max-w-md text-sm leading-relaxed text-[var(--sidebar-muted)]">
                            Dirancang untuk memindahkan pencatatan HR harian dari percakapan dan lembar kerja manual ke sistem operasional yang rapi serta terukur.
                        </p>
                    </div>

                    <div className="mt-8 space-y-3">
                        {ROLE_HIGHLIGHTS.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-xl border border-[var(--sidebar-border)] bg-[var(--surface-sidebar-hover)]/85 px-4 py-3.5"
                            >
                                <div className="flex items-center gap-2">
                                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#0F766E] text-white" aria-hidden="true">
                                        <IconCheck className="h-3.5 w-3.5" />
                                    </span>
                                    <h2 className="text-sm font-semibold text-white">{item.title}</h2>
                                </div>
                                <p className="mt-1.5 pl-7 text-xs leading-relaxed text-[var(--sidebar-muted)]">
                                    {item.detail}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative z-10 mt-10 flex items-center justify-between border-t border-[var(--sidebar-border)] pt-5 text-xs text-[var(--sidebar-muted)]">
                    <span className="inline-flex items-center gap-2">
                        <IconClock className="h-4 w-4 text-[var(--accent-highlight)]" />
                        <span>Jam kantor: Senin s.d. Jumat, 08:00 - 17:00 WIB</span>
                    </span>
                </div>
            </aside>

            {/* Right Sign-In Canvas */}
            <div className="flex min-h-screen flex-col lg:col-span-7">
                <header className="flex items-center justify-between px-5 py-4 sm:px-8">
                    <div className="lg:hidden">
                        <BrandMark />
                    </div>
                    <p className="hidden text-xs font-medium text-[var(--ink-muted)] lg:block">
                        Portal Internal Karyawan &amp; HRD
                    </p>
                    <ThemeToggle />
                </header>

                <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-5 pt-2 pb-12 sm:px-8">
                    <div className="animate-enter surface-card rounded-2xl p-6 sm:p-9">
                        <div className="border-b border-[var(--border-hairline)] pb-5">
                            <p className="text-xs font-semibold tracking-wider text-[var(--brand-text)] uppercase lg:hidden">
                                PT Nusantara Digital Solusi
                            </p>
                            <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                                Masuk ke Akun Kerja
                            </h2>
                            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                                Gunakan email perusahaan dan kata sandi Anda untuk membuka ruang kerja NusaHR.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-semibold text-[var(--ink-primary)]"
                                >
                                    Alamat Email
                                </label>
                                <div className="relative mt-1.5">
                                    <IconMail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        value={data.email}
                                        onChange={(e) => {
                                            setSelectedDemo('');
                                            setData('email', e.target.value);
                                        }}
                                        placeholder="nama@perusahaan.co.id"
                                        aria-invalid={Boolean(errors.email)}
                                        aria-describedby={errors.email ? 'email-error' : undefined}
                                        className="block min-h-12 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] py-2.5 pr-4 pl-10 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors duration-150 focus:border-[var(--brand-primary)]"
                                    />
                                </div>
                                {errors.email && (
                                    <p id="email-error" role="alert" className="mt-1.5 text-sm font-medium text-[var(--status-danger-text)]">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-semibold text-[var(--ink-primary)]"
                                >
                                    Kata Sandi
                                </label>
                                <div className="relative mt-1.5">
                                    <IconKey className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
                                    <input
                                        id="password"
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="current-password"
                                        required
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="Masukkan kata sandi"
                                        aria-invalid={Boolean(errors.password)}
                                        aria-describedby={errors.password ? 'password-error' : undefined}
                                        className="block min-h-12 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] py-2.5 pr-12 pl-10 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors duration-150 focus:border-[var(--brand-primary)]"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                                        className="absolute inset-y-0 right-0 inline-flex w-11 items-center justify-center rounded-r-xl text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                                    >
                                        <IconEye off={showPassword} />
                                    </button>
                                </div>
                                {errors.password && (
                                    <p id="password-error" role="alert" className="mt-1.5 text-sm font-medium text-[var(--status-danger-text)]">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center justify-between">
                                <label htmlFor="remember" className="inline-flex min-h-11 items-center gap-2.5 text-sm text-[var(--ink-secondary)]">
                                    <input
                                        id="remember"
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="h-4 w-4 rounded border-[var(--border-strong)] accent-[var(--brand-primary)]"
                                    />
                                    <span>Ingat sesi saya di perangkat ini</span>
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="flex min-h-12 w-full items-center justify-center rounded-xl bg-[var(--accent-cta)] px-5 py-3 text-sm font-semibold text-[var(--accent-on-cta)] shadow-sm transition-colors duration-150 hover:bg-[var(--accent-cta-hover)] disabled:opacity-60"
                            >
                                {processing ? 'Memverifikasi akun...' : 'Masuk ke Portal NusaHR'}
                            </button>
                        </form>

                        {demoAccounts.length > 0 && (
                            <div className="mt-7 border-t border-[var(--border-hairline)] pt-5">
                                <div className="flex items-center justify-between gap-2 text-xs">
                                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink-secondary)]">
                                        <IconShield className="h-4 w-4 text-[var(--brand-text)]" />
                                        <span>Pilih Akun Uji Coba Lokal</span>
                                    </span>
                                    <span className="font-mono-tabular text-[var(--ink-muted)]">sandi: password</span>
                                </div>
                                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                                    {demoAccounts.map((acc) => {
                                        const isPicked = selectedDemo === acc.email;
                                        return (
                                            <button
                                                key={acc.email}
                                                type="button"
                                                onClick={() => fillDemoAccount(acc.email)}
                                                className={`flex min-h-12 flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition-all duration-150 ${
                                                    isPicked
                                                        ? 'border-[var(--brand-primary)] bg-[var(--brand-primary-soft)]'
                                                        : 'border-[var(--border-hairline)] bg-[var(--surface-page)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]'
                                                }`}
                                            >
                                                <span className="text-xs font-semibold text-[var(--ink-primary)]">
                                                    {acc.label}
                                                </span>
                                                <span className="w-full truncate font-mono-tabular text-[11px] text-[var(--ink-muted)]">
                                                    {acc.email}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            <Toast success={flash?.success} error={flash?.error} />
        </div>
    );
}
