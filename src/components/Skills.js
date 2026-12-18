import data from '../data/portfolioData.json';
import { SkillIcon } from '../utils/skillIcons';

const ACCENT_STYLES = {
    sky: {
        icon: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
        hover: 'hover:border-sky-400/60',
    },
    emerald: {
        icon: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
        hover: 'hover:border-emerald-400/60',
    },
    violet: {
        icon: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
        hover: 'hover:border-violet-400/60',
    },
};

export default function Skills() {
    return (
        <section id="skills" className="w-full py-6 sm:py-8 lg:py-14 px-6 sm:px-10 lg:px-16 xl:px-24">
            <div className="w-full space-y-6 sm:space-y-8">
                <div className="space-y-3 reveal">
                    <span className="inline-block text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                        Core Competencies
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Tech Stack &amp; Skills</h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
                        Technologies and tools I rely on to architect scalable backends, accessible interfaces, and AI-enhanced workflows.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
                    {data.skillGroups.map((group) => {
                        const style = ACCENT_STYLES[group.accent] || ACCENT_STYLES.sky;
                        return (
                            <div key={group.id} className="glass-card rounded-3xl p-6 sm:p-7 space-y-5 reveal">
                                <div className="flex items-center gap-3">
                                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${style.icon}`}>
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold">{group.title}</h3>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{group.subtitle}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                    {group.skills.map((skill) => (
                                        <div
                                            key={skill}
                                            className={`flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/60 dark:bg-slate-900/55 border border-slate-200/50 dark:border-slate-700/40 ${style.hover} transition-colors min-w-0`}
                                        >
                                            <SkillIcon name={skill} className="w-3.5 h-3.5 shrink-0" />
                                            <span className="text-[11px] sm:text-xs font-semibold truncate">{skill}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}