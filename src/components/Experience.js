import data from '../data/portfolioData.json';

const ACCENT_MAP = {
    sky: { text: 'text-sky-600 dark:text-sky-400', badge: 'bg-sky-500/15 text-sky-700 dark:text-sky-300', dot: 'from-sky-400 to-indigo-500' },
    indigo: { text: 'text-indigo-600 dark:text-indigo-400', badge: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300', dot: 'from-indigo-400 to-violet-500' },
    violet: { text: 'text-violet-600 dark:text-violet-400', badge: 'bg-violet-500/15 text-violet-700 dark:text-violet-300', dot: 'from-violet-400 to-fuchsia-500' },
};

export default function Experience() {
    return (
        <section id="experience" className="w-full py-24 lg:py-32 px-6 sm:px-10 lg:px-16 xl:px-24">
            <div className="w-full space-y-20">
                <div className="space-y-12">
                    <div className="space-y-3 reveal">
                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                            Career Journey
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Work Experience</h2>
                        <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
                            7+ years building production web platforms, leading frontend architecture, and integrating AI capabilities.
                        </p>
                    </div>

                    <div className="relative border-l-2 border-sky-500/30 dark:border-sky-400/25 ml-3 sm:ml-6 space-y-10 pl-8 sm:pl-12">
                        {data.experience.map((role) => {
                            const accent = ACCENT_MAP[role.accent] || ACCENT_MAP.sky;
                            return (
                                <div key={role.id} className="relative reveal">
                                    <span className={`timeline-dot absolute -left-[41px] sm:-left-[57px] top-6 w-4 h-4 rounded-full bg-gradient-to-br ${accent.dot}`} />
                                    <div className="glass-card glass-card-hover rounded-3xl p-8 space-y-4">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                            <div>
                                                <h3 className="text-xl sm:text-2xl font-bold">{role.title}</h3>
                                                <p className={`font-semibold ${accent.text}`}>{role.company}</p>
                                            </div>
                                            <span className={`inline-flex self-start px-3.5 py-1.5 rounded-full text-xs font-semibold ${accent.badge}`}>
                                                {role.period}
                                            </span>
                                        </div>
                                        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                                            {role.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div id="education" className="pt-8 space-y-10 scroll-mt-24">
                    <div className="space-y-3 reveal">
                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                            Academic Background
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Education</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {data.education.map((edu) => {
                            const accent = ACCENT_MAP[edu.accent] || ACCENT_MAP.sky;
                            return (
                                <div key={edu.id} className="glass-card glass-card-hover rounded-3xl p-8 space-y-4 reveal">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${accent.badge}`}>
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path d="M12 14l9-5-9-5-9 5 9 5z" />
                                            <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                        </svg>
                                    </div>
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="text-xl font-bold">{edu.degree}</h3>
                                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-500/10 text-slate-600 dark:text-slate-300">
                                            {edu.period}
                                        </span>
                                    </div>
                                    <p className={`font-semibold text-sm ${accent.text}`}>{edu.institution}</p>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{edu.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}