export function ProgressBadge({ percentage }: { percentage: number }) {
    return (
        <div className="flex items-center gap-2">
            <div className="flex-grow h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                    className="h-full bg-blue-600 transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                />
            </div>
            <span className="text-xs font-bold text-slate-600 min-w-[32px]">{percentage}%</span>
        </div>
    );
}
