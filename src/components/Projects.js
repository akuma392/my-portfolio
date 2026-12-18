import { useState } from 'react';
import data from '../data/portfolioData.json';

const TAG_COLORS = {
    sky: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
    emerald: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    indigo: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
    violet: 'bg-violet-500/10 text-violet-700 dark:text-violet-300',
    pink: 'bg-pink-500/10 text-pink-700 dark:text-pink-300',
    amber: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
    green: 'bg-green-500/10 text-green-700 dark:text-green-300',
    slate: 'bg-slate-500/10 text-slate-700 dark:text-slate-300',
};

function ProjectPreview({ type }) {
    switch (type) {
        case 'code':
            return (
                <div className="rounded-2xl bg-white/75 dark:bg-slate-900/75 p-4 font-mono text-xs text-slate-700 dark:text-slate-300 space-y-1.5 shadow-sm">
                    <div className="text-sky-600 dark:text-sky-400 font-semibold">// quick-bin snippet sync</div>
                    <div>export const paste = await supabase</div>
                    <div className="pl-4 text-emerald-600 dark:text-emerald-400">.from(&apos;snippets&apos;).insert(data);</div>
                </div>
            );
        case 'rag':
            return (
                <div className="rounded-2xl bg-white/75 dark:bg-slate-900/75 p-4 space-y-2 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-semibold text-violet-600 dark:text-violet-400">
                        <span className="w-2 h-2 rounded-full bg-violet-500" />
                        RAG Semantic Search
                    </div>
                    <div className="h-2.5 w-5/6 rounded-full bg-violet-500/25" />
                    <div className="h-2.5 w-2/3 rounded-full bg-indigo-500/20" />
                </div>
            );
        case 'editor':
            return (
                <div className="rounded-2xl bg-white/75 dark:bg-slate-900/75 p-4 space-y-2 text-xs shadow-sm">
                    <div className="flex gap-2 pb-1.5 border-b border-slate-200 dark:border-slate-700 font-bold text-slate-600 dark:text-slate-300">
                        <span>B</span><span className="italic">I</span><span className="underline">U</span>
                        <span className="ml-auto text-emerald-600 dark:text-emerald-400">@mention</span>
                    </div>
                    <div className="text-slate-700 dark:text-slate-300">
                        Reviewing <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-700 dark:text-sky-300">@alex</span> edits...
                    </div>
                </div>
            );
        case 'palette':
            return (
                <div className="rounded-2xl bg-white/75 dark:bg-slate-900/75 p-4 flex items-center justify-between shadow-sm">
                    <div className="flex gap-2">
                        <span className="w-7 h-7 rounded-lg bg-slate-800" />
                        <span className="w-7 h-7 rounded-lg bg-amber-400" />
                        <span className="w-7 h-7 rounded-lg bg-sky-500" />
                    </div>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">94% Match</span>
                </div>
            );
        case 'chart':
            return (
                <div className="rounded-2xl bg-white/75 dark:bg-slate-900/75 p-4 flex items-end gap-2 h-20 shadow-sm">
                    <div className="w-full bg-sky-400/50 rounded-t-md h-1/2" />
                    <div className="w-full bg-indigo-500/60 rounded-t-md h-4/5" />
                    <div className="w-full bg-sky-500/70 rounded-t-md h-2/3" />
                    <div className="w-full bg-violet-500/75 rounded-t-md h-full" />
                    <div className="w-full bg-cyan-500/60 rounded-t-md h-3/4" />
                </div>
            );
        default:
            return (
                <div className="rounded-2xl bg-white/75 dark:bg-slate-900/75 p-4 text-xs space-y-1.5 shadow-sm">
                    <div className="text-cyan-600 dark:text-cyan-400 font-semibold">AI Summarize &amp; Rewrite</div>
                    <div className="text-slate-600 dark:text-slate-400">Drafted 3 concise action items from your PDF.</div>
                </div>
            );
    }
}

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('all');

    const filteredProjects = data.projects.filter(
        (p) => activeFilter === 'all' || p.category === activeFilter
    );

    return (
        <section id="projects" className="w-full py-6 sm:py-8 lg:py-14 px-6 sm:px-10 lg:px-16 xl:px-24">
            <div className="w-full space-y-6 sm:space-y-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 reveal">
                    <div className="space-y-3">
                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                            Portfolio Showcase
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Featured Projects</h2>
                        <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
                            Selected full-stack platforms, custom rich-text plugins, and AI-powered developer tools built for speed and polish.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                        {data.projectCategories.map((cat) => (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setActiveFilter(cat.id)}
                                className={
                                    activeFilter === cat.id
                                        ? 'px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/20 transition-all'
                                        : 'px-4 py-2 rounded-xl text-sm font-semibold glass-card text-slate-700 dark:text-slate-300 hover:border-sky-400/50 transition-all'
                                }
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
                    {filteredProjects.map((project) => (
                        <article key={project.id} className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col reveal visible">
                            <div className={`h-48 p-5 bg-gradient-to-br ${project.gradient} border-b border-slate-200/40 dark:border-slate-700/40 flex flex-col justify-between`}>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                                    </div>
                                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200">
                                        {project.categoryLabel}
                                    </span>
                                </div>
                                <ProjectPreview type={project.previewType} />
                            </div>

                            <div className="p-7 flex-1 flex flex-col justify-between space-y-6">
                                <div className="space-y-3">
                                    <h3 className="text-xl font-bold">{project.title}</h3>
                                    {(project.role || project.location) && (
                                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                            {project.role}
                                            {project.role && project.location ? ' · ' : ''}
                                            {project.location}
                                        </p>
                                    )}
                                    {Array.isArray(project.points) ? (
                                        <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                            {project.points.map((point, idx) => (
                                                <li key={idx}>{point}</li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{project.description}</p>
                                    )}
                                    <div className="flex flex-wrap gap-2 pt-1">
                                        {project.tags.map((tag) => (
                                            <span key={tag.name} className={`px-2.5 py-1 rounded-lg text-xs font-medium ${TAG_COLORS[tag.color] || TAG_COLORS.slate}`}>
                                                {tag.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/80 text-sm font-semibold">
                                    <a href={project.demoUrl} className="inline-flex items-center gap-1.5 text-sky-600 dark:text-sky-400 hover:underline">
                                        Live Demo
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                    <a href={project.githubUrl} className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
                                        GitHub
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}