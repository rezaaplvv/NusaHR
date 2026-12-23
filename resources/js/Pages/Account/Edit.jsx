import { Head, useForm } from '@inertiajs/react';
import { ActiveBadge, AvatarInitials, RoleBadge } from '../../Components/RoleBadge';
import AppLayout from '../../Layouts/AppLayout';

export default function Edit({ profile }) {
    const profileForm = useForm({
        name: profile.name,
        email: profile.email,
    });

    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    function submitProfile(event) {
        event.preventDefault();
        profileForm.put('/account/profile', {
            preserveScroll: true,
        });
    }

    function submitPassword(event) {
        event.preventDefault();
        passwordForm.put('/account/password', {
            preserveScroll: true,
            onSuccess: () => passwordForm.reset(),
        });
    }

    const pwdLen = passwordForm.data.password.length;
    const pwdMeterPercent = Math.min(100, Math.round((pwdLen / 12) * 100));
    const pwdLabel =
        pwdLen === 0 ? 'Belum diisi' : pwdLen < 8 ? 'Terlalu pendek (minimal 8 karakter)' : pwdLen < 12 ? 'Memenuhi syarat' : 'Kuat';

    return (
        <AppLayout
            title="Profil & Keamanan"
            subtitle="Perbarui identitas akun kerja dan jaga keamanan kata sandi Anda."
        >
            <Head title="Profil & Keamanan" />

            {/* Profile Identity Banner */}
            <section className="animate-enter surface-card mb-6 flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                    <AvatarInitials name={profile.name} role={profile.role} size="lg" />
                    <div className="min-w-0">
                        <h2 className="truncate font-display text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl">
                            {profile.name}
                        </h2>
                        <p className="truncate font-mono-tabular text-sm text-[var(--ink-muted)]">
                            {profile.email}
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <RoleBadge role={profile.role} label={profile.role_label} />
                    <ActiveBadge active={profile.is_active} />
                    <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono-tabular text-xs text-[var(--ink-secondary)]">
                        Terdaftar {profile.created_at}
                    </span>
                </div>
            </section>

            <div className="animate-enter-delay-1 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Profile Form */}
                <section className="surface-card rounded-2xl p-6 lg:col-span-7">
                    <div className="border-b border-[var(--border-hairline)] pb-4">
                        <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                            Informasi Akun
                        </h3>
                        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                            Perubahan nama dan email langsung diterapkan pada sesi aktif Anda.
                        </p>
                    </div>

                    <form onSubmit={submitProfile} className="mt-5 space-y-5" noValidate>
                        <div>
                            <label htmlFor="profile-name" className="block text-sm font-semibold text-[var(--ink-primary)]">
                                Nama Lengkap
                            </label>
                            <input
                                id="profile-name"
                                type="text"
                                required
                                value={profileForm.data.name}
                                onChange={(e) => profileForm.setData('name', e.target.value)}
                                aria-invalid={Boolean(profileForm.errors.name)}
                                className="mt-1.5 block min-h-12 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] transition-colors duration-150 focus:border-[var(--brand-primary)]"
                            />
                            {profileForm.errors.name && (
                                <p role="alert" className="mt-1.5 text-sm font-medium text-[var(--status-danger-text)]">
                                    {profileForm.errors.name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="profile-email" className="block text-sm font-semibold text-[var(--ink-primary)]">
                                Alamat Email
                            </label>
                            <input
                                id="profile-email"
                                type="email"
                                required
                                value={profileForm.data.email}
                                onChange={(e) => profileForm.setData('email', e.target.value)}
                                aria-invalid={Boolean(profileForm.errors.email)}
                                className="mt-1.5 block min-h-12 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] transition-colors duration-150 focus:border-[var(--brand-primary)]"
                            />
                            {profileForm.errors.email && (
                                <p role="alert" className="mt-1.5 text-sm font-medium text-[var(--status-danger-text)]">
                                    {profileForm.errors.email}
                                </p>
                            )}
                        </div>

                        <div className="flex justify-end border-t border-[var(--border-hairline)] pt-4">
                            <button
                                type="submit"
                                disabled={profileForm.processing}
                                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--accent-cta)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-on-cta)] shadow-sm transition-colors duration-150 hover:bg-[var(--accent-cta-hover)] disabled:opacity-60"
                            >
                                {profileForm.processing ? 'Menyimpan...' : 'Simpan Profil'}
                            </button>
                        </div>
                    </form>
                </section>

                {/* Password Form */}
                <section className="surface-card rounded-2xl p-6 lg:col-span-5">
                    <div className="border-b border-[var(--border-hairline)] pb-4">
                        <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                            Ubah Kata Sandi
                        </h3>
                        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                            Gunakan minimal 8 karakter untuk menjaga keamanan akun.
                        </p>
                    </div>

                    <form onSubmit={submitPassword} className="mt-5 space-y-4" noValidate>
                        <div>
                            <label htmlFor="current-password" className="block text-sm font-semibold text-[var(--ink-primary)]">
                                Kata Sandi Saat Ini
                            </label>
                            <input
                                id="current-password"
                                type="password"
                                autoComplete="current-password"
                                required
                                value={passwordForm.data.current_password}
                                onChange={(e) => passwordForm.setData('current_password', e.target.value)}
                                aria-invalid={Boolean(passwordForm.errors.current_password)}
                                className="mt-1.5 block min-h-12 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] transition-colors duration-150 focus:border-[var(--brand-primary)]"
                            />
                            {passwordForm.errors.current_password && (
                                <p role="alert" className="mt-1.5 text-sm font-medium text-[var(--status-danger-text)]">
                                    {passwordForm.errors.current_password}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="new-password" className="block text-sm font-semibold text-[var(--ink-primary)]">
                                Kata Sandi Baru
                            </label>
                            <input
                                id="new-password"
                                type="password"
                                autoComplete="new-password"
                                required
                                value={passwordForm.data.password}
                                onChange={(e) => passwordForm.setData('password', e.target.value)}
                                aria-invalid={Boolean(passwordForm.errors.password)}
                                className="mt-1.5 block min-h-12 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] transition-colors duration-150 focus:border-[var(--brand-primary)]"
                            />
                            <div className="mt-2">
                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
                                    <div
                                        className={`h-full rounded-full transition-[width] duration-200 ${
                                            pwdLen < 8 ? 'bg-[#B45309]' : 'bg-[#0F766E]'
                                        }`}
                                        style={{ width: `${pwdMeterPercent}%` }}
                                    />
                                </div>
                                <p className="mt-1 text-xs text-[var(--ink-muted)]">{pwdLabel}</p>
                            </div>
                            {passwordForm.errors.password && (
                                <p role="alert" className="mt-1.5 text-sm font-medium text-[var(--status-danger-text)]">
                                    {passwordForm.errors.password}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="confirm-password" className="block text-sm font-semibold text-[var(--ink-primary)]">
                                Konfirmasi Kata Sandi Baru
                            </label>
                            <input
                                id="confirm-password"
                                type="password"
                                autoComplete="new-password"
                                required
                                value={passwordForm.data.password_confirmation}
                                onChange={(e) => passwordForm.setData('password_confirmation', e.target.value)}
                                className="mt-1.5 block min-h-12 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] transition-colors duration-150 focus:border-[var(--brand-primary)]"
                            />
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={passwordForm.processing}
                                className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[var(--brand-primary)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[var(--brand-primary-hover)] disabled:opacity-60"
                            >
                                {passwordForm.processing ? 'Memperbarui...' : 'Perbarui Kata Sandi'}
                            </button>
                        </div>
                    </form>
                </section>
            </div>
        </AppLayout>
    );
}
