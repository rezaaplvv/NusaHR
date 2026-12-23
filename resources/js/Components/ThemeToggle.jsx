import { useEffect, useState } from 'react';
import { IconMoon, IconSun } from './Icons';

export default function ThemeToggle({ className = '' }) {
    const [dark, setDark] = useState(false);

    useEffect(() => {
        setDark(document.documentElement.classList.contains('dark'));
    }, []);

    function toggleTheme() {
        const next = !dark;
        setDark(next);
        document.documentElement.classList.toggle('dark', next);
        try {
            localStorage.setItem('nusahr_theme', next ? 'dark' : 'light');
        } catch {
            // Ignore storage errors in restricted contexts
        }
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? 'Beralih ke tema terang' : 'Beralih ke tema gelap'}
            aria-pressed={dark}
            title={dark ? 'Tema terang' : 'Tema gelap'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] active:bg-[var(--surface-muted)] ${className}`}
        >
            {dark ? <IconSun className="h-5 w-5" /> : <IconMoon className="h-5 w-5" />}
        </button>
    );
}
