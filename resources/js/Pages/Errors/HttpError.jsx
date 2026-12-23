import { Head, Link, usePage } from '@inertiajs/react';
import BrandMark from '../../Components/BrandMark';
import ThemeToggle from '../../Components/ThemeToggle';

export default function HttpError({ status = 403, message }) {
    const { auth } = usePage().props;
    const isForbidden = status === 403;

    const heading = isForbidden ? 'Akses Halaman Ditolak' : 'Halaman Tidak Ditemukan';
    const description =
        message ||
        (isForbidden
            ? 'Peran akun Anda tidak memiliki izin untuk membuka halaman ini.'
            : 'Alamat yang Anda tuju tidak tersedia di sistem NusaHR.');

    return (
        <div className="flex min-h-screen flex-col bg-[var(--surface-page)] text-[var(--ink-primary)]">
            <Head title={`${status} ${heading}`} />

            <header className="mx-auto flex w-full max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
                <BrandMark />
                <ThemeToggle />
            </header>

            <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-12 sm:px-6">
                <div className="animate-enter surface-card rounded-2xl p-8">
                    <p className="font-mono-tabular text-sm font-semibold text-[var(--accent-cta)]">
                        KODE {status}
                    </p>
                    <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--ink-primary)]">
                        {heading}
                    </h1>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Link
                            href={auth?.user ? '/dashboard' : '/login'}
                            className="inline-flex min-h-11 items-center rounded-xl bg-[var(--brand-primary)] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--brand-primary-hover)]"
                        >
                            {auth?.user ? 'Kembali ke Dashboard' : 'Ke Halaman Masuk'}
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
