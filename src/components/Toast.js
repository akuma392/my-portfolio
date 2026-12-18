export default function Toast({ message, visible }) {
    return (
        <div
            role="status"
            className={`fixed bottom-6 right-6 z-50 glass-card rounded-2xl px-5 py-3.5 flex items-center gap-3 text-sm font-semibold text-slate-800 dark:text-white border-emerald-500/40 transition-all duration-300 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
                }`}
        >
            <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            </span>
            <span>{message}</span>
        </div>
    );
}