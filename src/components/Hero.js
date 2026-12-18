import data from '../data/portfolioData.json';

const COLOR_MAP = {
    sky: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
    indigo: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
    violet: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
    emerald: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
};

function StatIcon({ type }) {
    switch (type) {
        case 'clock':
            return <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />;
        case 'folder':
            return <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />;
        case 'monitor':
            return <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />;
        default:
            return <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />;
    }
}

export default function Hero() {
    const { profile, stats } = data;

    return (
        <section id="home" className="w-full pt-20 pb-5 sm:pt-24 sm:pb-8 lg:pt-28 lg:pb-10 px-6 sm:px-10 lg:px-16 xl:px-24 flex items-center">
            <div className="w-full space-y-6 sm:space-y-8 lg:space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 xl:gap-16 items-center">
                    <div className="lg:col-span-7 space-y-6 sm:space-y-8 reveal visible">
                        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300 border-emerald-500/30">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                            </span>
                            {profile.availability}
                        </div>

                        <div className="space-y-4">
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.08]">
                                Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
                            </h1>
                            <p className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-200">
                                {profile.role}
                            </p>
                            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                                With <strong className="text-slate-900 dark:text-white font-semibold">{profile.experienceYears}</strong>, {profile.bio}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            <a
                                href="#projects"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-lg shadow-sky-500/25 transition-all hover:scale-[1.02] active:scale-95"
                            >
                                View Projects
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </a>
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-semibold glass-card glass-card-hover text-slate-800 dark:text-slate-100"
                            >
                                Get in Touch
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-5 flex justify-center lg:justify-end reveal visible">
                        <div className="glass-card relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] lg:w-[360px] lg:h-[360px] overflow-hidden rounded-full p-2.5">
                            <img
                                src="/Abhi_kum.jpeg"
                                alt={`${profile.name} portrait`}
                                className="w-full h-full object-cover object-[center_35%] rounded-full"
                            />
                        </div>
                    </div>
                </div>

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 reveal visible">
                    {stats.map((stat) => (
                        <div key={stat.id} className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[155px]">
                            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-4 ${COLOR_MAP[stat.color]}`}>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <StatIcon type={stat.icon} />
                                </svg>
                            </div>
                            <div>
                                <div className={`${stat.value.length > 5 ? 'text-2xl sm:text-3xl leading-tight' : 'text-3xl sm:text-4xl'} font-extrabold text-gradient`}>
                                    {stat.value}
                                </div>
                                <div className="text-sm font-medium text-slate-600 dark:text-slate-400 mt-1">{stat.label}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}