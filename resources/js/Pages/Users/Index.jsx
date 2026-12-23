import { Head, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { IconPlus, IconSearch } from '../../Components/Icons';
import Modal from '../../Components/Modal';
import { ActiveBadge, AvatarInitials, RoleBadge } from '../../Components/RoleBadge';
import AppLayout from '../../Layouts/AppLayout';

export default function UsersIndex({ users, filters, summary }) {
    const { auth } = usePage().props;
    const currentUserId = auth.user.id;

    const [search, setSearch] = useState(filters.search || '');
    const [roleFilter, setRoleFilter] = useState(filters.role || 'all');
    const [createOpen, setCreateOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [togglingId, setTogglingId] = useState(null);

    const createForm = useForm({
        name: '',
        email: '',
        role: 'employee',
        password: '',
    });

    const editForm = useForm({
        name: '',
        email: '',
        role: 'employee',
    });

    const roleCards = [
        { value: 'all', label: 'Semua Akun', count: summary.total, hint: `${summary.active} berstatus aktif` },
        { value: 'hrd', label: 'HRD / Admin', count: summary.hrd, hint: 'Akses penuh sistem' },
        { value: 'manager', label: 'Manager Divisi', count: summary.manager, hint: 'Persetujuan tahap 1' },
        { value: 'employee', label: 'Karyawan', count: summary.employee, hint: 'Layanan mandiri ESS' },
    ];

    function applyFilter(nextSearch, nextRole) {
        router.get(
            '/users',
            {
                ...(nextSearch ? { search: nextSearch } : {}),
                ...(nextRole && nextRole !== 'all' ? { role: nextRole } : {}),
            },
            {
                preserveState: true,
                replace: true,
            }
        );
    }

    function handleSearchSubmit(event) {
        event.preventDefault();
        applyFilter(search.trim(), roleFilter);
    }

    function handleRoleTab(nextRole) {
        setRoleFilter(nextRole);
        applyFilter(search.trim(), nextRole);
    }

    function resetFilters() {
        setSearch('');
        setRoleFilter('all');
        router.get('/users', {}, { preserveState: true, replace: true });
    }

    function openCreateModal() {
        createForm.reset();
        createForm.clearErrors();
        setCreateOpen(true);
    }

    function submitCreate(event) {
        event.preventDefault();
        createForm.post('/users', {
            preserveScroll: true,
            onSuccess: () => {
                setCreateOpen(false);
                createForm.reset();
            },
        });
    }

    function openEditModal(user) {
        editForm.clearErrors();
        editForm.setData({
            name: user.name,
            email: user.email,
            role: user.role,
        });
        setEditingUser(user);
    }

    function submitEdit(event) {
        event.preventDefault();
        if (!editingUser) return;

        editForm.put(`/users/${editingUser.id}`, {
            preserveScroll: true,
            onSuccess: () => setEditingUser(null),
        });
    }

    function handleToggleActive(user) {
        setTogglingId(user.id);
        router.patch(`/users/${user.id}/toggle-active`, {}, {
            preserveScroll: true,
            onFinish: () => setTogglingId(null),
        });
    }

    const hasActiveFilter = Boolean(filters.search) || (filters.role && filters.role !== 'all');

    return (
        <AppLayout
            title="Pengguna & Peran"
            subtitle="Kelola akun masuk dan kendali hak akses RBAC untuk HRD, Manager Divisi, dan Karyawan."
            actions={
                <button
                    type="button"
                    onClick={openCreateModal}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--accent-cta)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-on-cta)] shadow-sm transition-colors duration-150 hover:bg-[var(--accent-cta-hover)]"
                >
                    <IconPlus className="h-4 w-4" />
                    <span>Tambah Pengguna</span>
                </button>
            }
        >
            <Head title="Pengguna & Peran" />

            {/* Interactive Role Filter Cards */}
            <section
                role="tablist"
                aria-label="Filter peran pengguna"
                className="animate-enter mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4"
            >
                {roleCards.map((card) => {
                    const selected = roleFilter === card.value;
                    return (
                        <button
                            key={card.value}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => handleRoleTab(card.value)}
                            className={`flex min-h-[88px] flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-150 ${
                                selected
                                    ? 'border-[var(--brand-primary)] bg-[var(--surface-focal)] text-[var(--focal-ink)] shadow-md'
                                    : 'surface-card-interactive text-[var(--ink-primary)]'
                            }`}
                        >
                            <div className="flex w-full items-center justify-between gap-2">
                                <span
                                    className={`text-xs font-semibold ${
                                        selected ? 'text-[var(--focal-muted)]' : 'text-[var(--ink-muted)]'
                                    }`}
                                >
                                    {card.label}
                                </span>
                                <span
                                    className={`font-mono-tabular text-xl font-bold ${
                                        selected ? 'text-[var(--accent-highlight)]' : 'text-[var(--ink-primary)]'
                                    }`}
                                >
                                    {card.count}
                                </span>
                            </div>
                            <p
                                className={`mt-2 text-xs ${
                                    selected ? 'text-[var(--focal-muted)]' : 'text-[var(--ink-muted)]'
                                }`}
                            >
                                {card.hint}
                            </p>
                        </button>
                    );
                })}
            </section>

            {/* Search & Data Table */}
            <section className="animate-enter-delay-1 surface-card overflow-hidden rounded-2xl">
                <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div>
                        <h2 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                            Daftar Akun Terdaftar
                        </h2>
                        <p className="text-xs text-[var(--ink-muted)]">
                            Menampilkan {users.length} dari {summary.total} akun.
                        </p>
                    </div>

                    <form onSubmit={handleSearchSubmit} className="flex w-full gap-2 sm:w-auto">
                        <div className="relative flex-1 sm:w-72">
                            <label htmlFor="user-search" className="sr-only">
                                Cari nama atau email pengguna
                            </label>
                            <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
                            <input
                                id="user-search"
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama atau email..."
                                className="block min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] py-2 pr-3 pl-9 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--brand-primary)]"
                            />
                        </div>
                        <button
                            type="submit"
                            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary)] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--brand-primary-hover)]"
                        >
                            Cari
                        </button>
                        {hasActiveFilter && (
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] px-3.5 text-sm font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
                            >
                                Reset
                            </button>
                        )}
                    </form>
                </div>

                {users.length === 0 ? (
                    <div className="px-6 py-14 text-center">
                        <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                            {hasActiveFilter ? 'Tidak ada pengguna yang cocok dengan filter.' : 'Belum ada akun pengguna terdaftar.'}
                        </p>
                        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                            {hasActiveFilter
                                ? 'Ubah kata kunci pencarian atau pilih tab Semua Akun untuk melihat daftar lengkap.'
                                : 'Mulai dengan menambahkan akun pengguna pertama untuk tim Anda.'}
                        </p>
                        <div className="mt-5 flex justify-center">
                            {hasActiveFilter ? (
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="inline-flex min-h-11 items-center rounded-xl border border-[var(--border-strong)] px-4 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                                >
                                    Reset filter
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={openCreateModal}
                                    className="inline-flex min-h-11 items-center rounded-xl bg-[var(--accent-cta)] px-4 text-sm font-semibold text-[var(--accent-on-cta)] hover:bg-[var(--accent-cta-hover)]"
                                >
                                    Tambah Pengguna Pertama
                                </button>
                            )}
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Desktop Table */}
                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full border-collapse text-left text-sm">
                                <thead>
                                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)]/75 text-xs font-semibold text-[var(--ink-muted)]">
                                        <th className="px-6 py-3.5">Pengguna</th>
                                        <th className="px-4 py-3.5">Peran RBAC</th>
                                        <th className="px-4 py-3.5">Status</th>
                                        <th className="px-4 py-3.5">Terdaftar</th>
                                        <th className="px-6 py-3.5 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[var(--border-hairline)]">
                                    {users.map((item) => {
                                        const isSelf = item.id === currentUserId;
                                        return (
                                            <tr key={item.id} className="transition-colors duration-150 hover:bg-[var(--surface-page)]">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <AvatarInitials name={item.name} role={item.role} size="md" />
                                                        <div className="min-w-0">
                                                            <p className="font-semibold text-[var(--ink-primary)]">
                                                                {item.name}
                                                                {isSelf && (
                                                                    <span className="ml-2 text-xs font-semibold text-[var(--brand-text)]">
                                                                        (Anda)
                                                                    </span>
                                                                )}
                                                            </p>
                                                            <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">{item.email}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-4">
                                                    <RoleBadge role={item.role} label={item.role_label} />
                                                </td>
                                                <td className="px-4 py-4">
                                                    <ActiveBadge active={item.is_active} />
                                                </td>
                                                <td className="px-4 py-4 font-mono-tabular text-xs text-[var(--ink-secondary)]">
                                                    {item.created_at}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="inline-flex items-center gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => openEditModal(item)}
                                                            className="inline-flex min-h-11 items-center rounded-xl border border-[var(--border-strong)] px-3.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)]"
                                                        >
                                                            Ubah
                                                        </button>
                                                        {!isSelf && (
                                                            <button
                                                                type="button"
                                                                disabled={togglingId === item.id}
                                                                onClick={() => handleToggleActive(item)}
                                                                className={`inline-flex min-h-11 items-center rounded-xl border px-3.5 text-xs font-semibold transition-colors duration-150 disabled:opacity-60 ${
                                                                    item.is_active
                                                                        ? 'border-[var(--status-danger-border)] text-[var(--status-danger-text)] hover:bg-[var(--status-danger-bg)]'
                                                                        : 'border-[var(--status-success-border)] text-[var(--status-success-text)] hover:bg-[var(--status-success-bg)]'
                                                                }`}
                                                            >
                                                                {togglingId === item.id
                                                                    ? 'Memproses...'
                                                                    : item.is_active
                                                                      ? 'Nonaktifkan'
                                                                      : 'Aktifkan'}
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile Card List */}
                        <ul className="divide-y divide-[var(--border-hairline)] md:hidden">
                            {users.map((item) => {
                                const isSelf = item.id === currentUserId;
                                return (
                                    <li key={item.id} className="space-y-3 p-4">
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="flex min-w-0 items-center gap-3">
                                                <AvatarInitials name={item.name} role={item.role} size="sm" />
                                                <div className="min-w-0">
                                                    <p className="truncate font-semibold text-[var(--ink-primary)]">
                                                        {item.name} {isSelf && <span className="text-xs text-[var(--brand-text)]">(Anda)</span>}
                                                    </p>
                                                    <p className="truncate font-mono-tabular text-xs text-[var(--ink-muted)]">{item.email}</p>
                                                </div>
                                            </div>
                                            <ActiveBadge active={item.is_active} />
                                        </div>
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <RoleBadge role={item.role} label={item.role_label} />
                                            <span className="font-mono-tabular text-xs text-[var(--ink-muted)]">{item.created_at}</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2 pt-1">
                                            <button
                                                type="button"
                                                onClick={() => openEditModal(item)}
                                                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-[var(--border-strong)] px-3 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                                            >
                                                Ubah
                                            </button>
                                            {!isSelf && (
                                                <button
                                                    type="button"
                                                    disabled={togglingId === item.id}
                                                    onClick={() => handleToggleActive(item)}
                                                    className={`inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border px-3 text-sm font-semibold disabled:opacity-60 ${
                                                        item.is_active
                                                            ? 'border-[var(--status-danger-border)] text-[var(--status-danger-text)] hover:bg-[var(--status-danger-bg)]'
                                                            : 'border-[var(--status-success-border)] text-[var(--status-success-text)] hover:bg-[var(--status-success-bg)]'
                                                    }`}
                                                >
                                                    {togglingId === item.id
                                                        ? 'Memproses...'
                                                        : item.is_active
                                                          ? 'Nonaktifkan'
                                                          : 'Aktifkan'}
                                                </button>
                                            )}
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </>
                )}
            </section>

            {/* Create User Modal */}
            <Modal
                open={createOpen}
                onClose={() => setCreateOpen(false)}
                title="Tambah Pengguna Baru"
                description="Akun yang dibuat dapat langsung masuk sesuai peran RBAC yang dipilih."
            >
                <form onSubmit={submitCreate} className="space-y-4" noValidate>
                    <div>
                        <label htmlFor="create-name" className="block text-sm font-semibold text-[var(--ink-primary)]">
                            Nama Lengkap
                        </label>
                        <input
                            id="create-name"
                            type="text"
                            required
                            value={createForm.data.name}
                            onChange={(e) => createForm.setData('name', e.target.value)}
                            placeholder="Nama lengkap karyawan"
                            className="mt-1.5 block min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-2.5 text-base text-[var(--ink-primary)]"
                        />
                        {createForm.errors.name && (
                            <p role="alert" className="mt-1 text-sm font-medium text-[var(--status-danger-text)]">
                                {createForm.errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="create-email" className="block text-sm font-semibold text-[var(--ink-primary)]">
                            Alamat Email
                        </label>
                        <input
                            id="create-email"
                            type="email"
                            required
                            value={createForm.data.email}
                            onChange={(e) => createForm.setData('email', e.target.value)}
                            placeholder="email@nusahr.test"
                            className="mt-1.5 block min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-2.5 text-base text-[var(--ink-primary)]"
                        />
                        {createForm.errors.email && (
                            <p role="alert" className="mt-1 text-sm font-medium text-[var(--status-danger-text)]">
                                {createForm.errors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="create-role" className="block text-sm font-semibold text-[var(--ink-primary)]">
                            Peran RBAC
                        </label>
                        <select
                            id="create-role"
                            value={createForm.data.role}
                            onChange={(e) => createForm.setData('role', e.target.value)}
                            className="mt-1.5 block min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-2.5 text-base text-[var(--ink-primary)]"
                        >
                            <option value="employee">Karyawan</option>
                            <option value="manager">Manager Divisi</option>
                            <option value="hrd">HRD / Admin</option>
                        </select>
                        {createForm.errors.role && (
                            <p role="alert" className="mt-1 text-sm font-medium text-[var(--status-danger-text)]">
                                {createForm.errors.role}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="create-password" className="block text-sm font-semibold text-[var(--ink-primary)]">
                            Kata Sandi Awal
                        </label>
                        <input
                            id="create-password"
                            type="password"
                            required
                            value={createForm.data.password}
                            onChange={(e) => createForm.setData('password', e.target.value)}
                            placeholder="Minimal 8 karakter"
                            className="mt-1.5 block min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-2.5 text-base text-[var(--ink-primary)]"
                        />
                        {createForm.errors.password && (
                            <p role="alert" className="mt-1 text-sm font-medium text-[var(--status-danger-text)]">
                                {createForm.errors.password}
                            </p>
                        )}
                    </div>

                    <div className="flex justify-end gap-2.5 border-t border-[var(--border-hairline)] pt-4">
                        <button
                            type="button"
                            onClick={() => setCreateOpen(false)}
                            className="inline-flex min-h-11 items-center rounded-xl border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={createForm.processing}
                            className="inline-flex min-h-11 items-center rounded-xl bg-[var(--accent-cta)] px-5 text-sm font-semibold text-[var(--accent-on-cta)] hover:bg-[var(--accent-cta-hover)] disabled:opacity-60"
                        >
                            {createForm.processing ? 'Menyimpan...' : 'Simpan Akun'}
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Edit User Modal */}
            <Modal
                open={Boolean(editingUser)}
                onClose={() => setEditingUser(null)}
                title="Ubah Data Pengguna"
                description="Sesuaikan nama, email, atau peran akses akun."
            >
                <form onSubmit={submitEdit} className="space-y-4" noValidate>
                    <div>
                        <label htmlFor="edit-name" className="block text-sm font-semibold text-[var(--ink-primary)]">
                            Nama Lengkap
                        </label>
                        <input
                            id="edit-name"
                            type="text"
                            required
                            value={editForm.data.name}
                            onChange={(e) => editForm.setData('name', e.target.value)}
                            className="mt-1.5 block min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-2.5 text-base text-[var(--ink-primary)]"
                        />
                        {editForm.errors.name && (
                            <p role="alert" className="mt-1 text-sm font-medium text-[var(--status-danger-text)]">
                                {editForm.errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="edit-email" className="block text-sm font-semibold text-[var(--ink-primary)]">
                            Alamat Email
                        </label>
                        <input
                            id="edit-email"
                            type="email"
                            required
                            value={editForm.data.email}
                            onChange={(e) => editForm.setData('email', e.target.value)}
                            className="mt-1.5 block min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-2.5 text-base text-[var(--ink-primary)]"
                        />
                        {editForm.errors.email && (
                            <p role="alert" className="mt-1 text-sm font-medium text-[var(--status-danger-text)]">
                                {editForm.errors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="edit-role" className="block text-sm font-semibold text-[var(--ink-primary)]">
                            Peran RBAC
                        </label>
                        <select
                            id="edit-role"
                            value={editForm.data.role}
                            onChange={(e) => editForm.setData('role', e.target.value)}
                            disabled={editingUser?.id === currentUserId}
                            className="mt-1.5 block min-h-11 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-2.5 text-base text-[var(--ink-primary)] disabled:opacity-60"
                        >
                            <option value="employee">Karyawan</option>
                            <option value="manager">Manager Divisi</option>
                            <option value="hrd">HRD / Admin</option>
                        </select>
                        {editingUser?.id === currentUserId && (
                            <p className="mt-1 text-xs text-[var(--ink-muted)]">
                                Peran akun HRD yang sedang aktif tidak dapat diubah sendiri.
                            </p>
                        )}
                    </div>

                    <div className="flex justify-end gap-2.5 border-t border-[var(--border-hairline)] pt-4">
                        <button
                            type="button"
                            onClick={() => setEditingUser(null)}
                            className="inline-flex min-h-11 items-center rounded-xl border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={editForm.processing}
                            className="inline-flex min-h-11 items-center rounded-xl bg-[var(--brand-primary)] px-5 text-sm font-semibold text-white hover:bg-[var(--brand-primary-hover)] disabled:opacity-60"
                        >
                            {editForm.processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </button>
                    </div>
                </form>
            </Modal>
        </AppLayout>
    );
}
