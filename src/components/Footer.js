import data from '../data/portfolioData.json';

export default function Footer() {
    return (
        <footer className="w-full py-5 sm:py-6 lg:py-8 px-6 sm:px-10 lg:px-16 xl:px-24 border-t border-slate-200/60 dark:border-slate-800/70">
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-sm text-slate-500 dark:text-slate-400">
                <p>
                    © {new Date().getFullYear()}{' '}
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{data.profile.name}</span>. All rights reserved.
                </p>
                <p>Built with React, HTML5 Canvas, Tailwind CSS &amp; smooth frosted glass.</p>
            </div>
        </footer>
    );
}