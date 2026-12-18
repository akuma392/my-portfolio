import data from '../data/portfolioData.json';
import { copyToClipboard } from '../utils/helpers';

export default function Contact({ onToast }) {
    const { profile } = data;

    const handleCopy = async () => {
        const ok = await copyToClipboard(profile.email);
        onToast(ok ? 'Email copied to clipboard!' : 'Could not copy email.');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        e.target.reset();
        onToast('Thank you! Your message has been sent.');
    };

    return (
        <section id="contact" className="w-full py-6 sm:py-8 lg:py-14 px-6 sm:px-10 lg:px-16 xl:px-24">
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 xl:gap-10 items-start">
                <div className="lg:col-span-5 space-y-8 reveal">
                    <div className="space-y-4">
                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                            Let&apos;s Connect
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Get in Touch</h2>
                        <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
                            Have a challenging project, full-time role, or collaboration idea in mind? Drop a message and I&apos;ll get back to you promptly.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4 min-w-0">
                                <div className="w-11 h-11 rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="truncate">
                                    <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Email</div>
                                    <div className="text-sm sm:text-base font-semibold truncate">{profile.email}</div>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/10 text-sky-700 dark:text-sky-300 hover:bg-sky-500/20 transition-colors shrink-0"
                            >
                                Copy
                            </button>
                        </div>

                        <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
                            <div className="w-11 h-11 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Location</div>
                                <div className="text-sm sm:text-base font-semibold">{profile.location}</div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                        <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-3.5 rounded-2xl glass-card glass-card-hover text-slate-700 dark:text-slate-200">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
                        </a>
                        <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-3.5 rounded-2xl glass-card glass-card-hover text-slate-700 dark:text-slate-200">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                        </a>
                        <a href={profile.socials.twitter} target="_blank" rel="noreferrer" aria-label="X / Twitter" className="p-3.5 rounded-2xl glass-card glass-card-hover text-slate-700 dark:text-slate-200">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                        </a>
                    </div>
                </div>

                <div className="lg:col-span-7 reveal">
                    <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 sm:p-10 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Your Name</label>
                                <input id="name" type="text" required placeholder="Jane Doe" className="w-full px-4 py-3.5 rounded-xl bg-white/70 dark:bg-slate-900/65 border border-slate-300/60 dark:border-slate-700/60 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 text-sm transition-all" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Email Address</label>
                                <input id="email" type="email" required placeholder="jane@example.com" className="w-full px-4 py-3.5 rounded-xl bg-white/70 dark:bg-slate-900/65 border border-slate-300/60 dark:border-slate-700/60 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 text-sm transition-all" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Message</label>
                            <textarea id="message" rows="5" required placeholder="Tell me about your project or opportunity..." className="w-full px-4 py-3.5 rounded-xl bg-white/70 dark:bg-slate-900/65 border border-slate-300/60 dark:border-slate-700/60 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 text-sm resize-none transition-all" />
                        </div>

                        <button
                            type="submit"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-lg shadow-sky-500/25 transition-all hover:scale-[1.02] active:scale-95"
                        >
                            Send Message
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}