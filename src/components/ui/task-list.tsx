"use client";

import { useState } from "react";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { ProgressBadge } from "./progress-badge";

interface Task {
    id: number;
    title: string;
    completed: number;
}

export function TaskList({
    initialTasks,
    planId
}: {
    initialTasks: Task[],
    planId: string
}) {
    const [tasks, setTasks] = useState(tasksSorted(initialTasks));
    const [loadingId, setLoadingId] = useState<number | null>(null);

    function tasksSorted(list: Task[]) {
        return [...list].sort((a, b) => a.id - b.id);
    }

    const toggleTask = async (taskId: number) => {
        setLoadingId(taskId);
        try {
            const res = await fetch(`/api/plans/${planId}/toggle`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ taskId }),
            });

            if (!res.ok) throw new Error("Erro ao atualizar");

            const data = await res.json();
            setTasks(tasksSorted(data.tasks));
        } catch (error) {
            console.error(error);
            alert("Erro ao atualizar progresso.");
        } finally {
            setLoadingId(null);
        }
    };

    const completedCount = tasks.filter(t => t.completed).length;
    const percentage = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm sticky top-8">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Seu Progresso</h2>
            <div className="mb-6">
                <div className="flex justify-between text-sm font-bold text-slate-600 mb-2">
                    <span>{percentage}% Concluído</span>
                    <span>{completedCount}/{tasks.length}</span>
                </div>
                <ProgressBadge percentage={percentage} />
            </div>

            <div className="space-y-3">
                {tasks.map((task) => (
                    <button
                        key={task.id}
                        disabled={loadingId === task.id}
                        onClick={() => toggleTask(task.id)}
                        className="w-full flex items-start gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors group text-left disabled:opacity-50"
                    >
                        <div className="mt-0.5 shrink-0">
                            {loadingId === task.id ? (
                                <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                            ) : task.completed ? (
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                            ) : (
                                <Circle className="w-5 h-5 text-slate-300 group-hover:text-blue-500" />
                            )}
                        </div>
                        <span className={`text-sm ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700 font-medium'}`}>
                            {task.title}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}
