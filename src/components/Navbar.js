import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import data from '../data/portfolioData.json';

const NAV_LINKS = [
    { href: '#home', label: 'Home' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#education', label: 'Education' },
    { href: '#contact', label: 'Contact' },
];

export default function Navbar({ onDownloadCV }) {
    const { toggleTheme } = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="glass-nav fixed top-0 left-0 right-0 z-50 transition-colors duration-300">
            <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 h-20 flex items-center justify-between gap-4">
                <a href="#home" className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight group shrink-0">
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-sky-500/25 group-hover:scale-105 transition-transform">
                        {data.profile.initials}
                    </span>
                    <span>
                        {data.profile.name}
                        <span className="text-sky-500">{data.profile.brandSuffix}</span>
                    </span>
                </a>

                <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
                    {NAV_LINKS.map((link) => (
                        <a key={link.href} href={link.href} className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-3 shrink-0">
                    <button
                        type="button"
                        onClick={onDownloadCV}
                        className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-md shadow-sky-500/25 transition-all hover:scale-[1.02] active:scale-95"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>Download CV</span>
                    </button>

                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label="Toggle light and dark theme"
                        className="p-2.5 rounded-xl glass-card hover:border-sky-400/60 text-slate-700 dark:text-amber-300 transition-all"
                    >
                        <svg className="w-5 h-5 hidden dark:block" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        <svg className="w-5 h-5 block dark:hidden text-indigo-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                        </svg>
                    </button>

                    <button
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label="Open navigation menu"
                        className="lg:hidden p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-200"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div className="lg:hidden px-6 pb-6 pt-2 border-t border-slate-200/50 dark:border-slate-800/70">
                    <nav className="flex flex-col gap-3 text-base font-medium text-slate-700 dark:text-slate-200">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="py-2 px-3 rounded-lg hover:bg-sky-500/10"
                            >
                                {link.label}
                            </a>
                        ))}
                        <button
                            type="button"
                            onClick={() => {
                                setMenuOpen(false);
                                onDownloadCV();
                            }}
                            className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-indigo-600"
                        >
                            Download CV
                        </button>
                    </nav>
                </div>
            )}
        </header>
    );
}