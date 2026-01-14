"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles, Loader2, BookOpen, Brain, Clock, Rocket } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/ui/page-transition";

export default function NewPlanPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const [topic, setTopic] = useState("");
    const [duration, setDuration] = useState("1 mês");
    const [isManual, setIsManual] = useState(false);
    const [manualDuration, setManualDuration] = useState("");

    const durations = [
        "1 semana",
        "2 semanas",
        "1 mês",
        "2 meses",
        "3 meses",
        "Manual"
    ];

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (loading) {
            setLoadingProgress(0);
            interval = setInterval(() => {
                setLoadingProgress((prev) => {
                    if (prev >= 95) return prev;
                    return prev + Math.random() * 5;
                });
            }, 500);
        }
        return () => clearInterval(interval);
    }, [loading]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const finalDuration = isManual ? manualDuration : duration;

        try {
            // Simulando o tempo de processamento da IA (10s)
            await new Promise(resolve => setTimeout(resolve, 10000));

            const res = await fetch("/api/plans/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ topic, duration: finalDuration }),
            });

            if (!res.ok) throw new Error("Falha ao gerar plano");

            const data = await res.json();
            router.push(`/dashboard/plan/${data.id}`);
        } catch (error) {
            console.error(error);
            alert("Houve um erro ao gerar seu plano. Tente novamente.");
            setLoading(false);
        }
    };

    const handleDurationChange = (val: string) => {
        if (val === "Manual") {
            setIsManual(true);
            setDuration("Manual");
        } else {
            setIsManual(false);
            setDuration(val);
        }
    };

    return (
        <PageTransition>
            <div className="min-h-screen bg-slate-50 flex flex-col">
                <header className="bg-white border-b border-slate-200 h-16 flex items-center shrink-0">
                    <div className="container mx-auto px-4 flex items-center justify-between">
                        <Link href="/dashboard" className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                                <BookOpen className="w-5 h-5" />
                            </div>
                            <span className="text-xl font-bold text-slate-900 tracking-tight">StudyPlan.AI</span>
                        </Link>
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="/dashboard" className="flex items-center gap-2">
                                <ArrowLeft className="w-4 h-4" />
                                Voltar
                            </Link>
                        </Button>
                    </div>
                </header>

                <main className="flex-grow container mx-auto px-4 py-12 flex items-center justify-center">
                    <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl border border-slate-200 p-8 sm:p-12 relative overflow-hidden">
                        {/* Decoration */}
                        <div className="absolute top-0 right-0 p-4">
                            <div className="w-20 h-20 bg-blue-50 rounded-full -mr-10 -mt-10 blur-2xl opacity-50"></div>
                        </div>

                        <div className="relative">
                            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 sm:mb-8 shadow-inner shadow-blue-200/50">
                                <Sparkles className="w-7 h-7 sm:w-8 sm:h-8" />
                            </div>

                            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 sm:mb-4 tracking-tight">
                                O que você quer dominar hoje?
                            </h1>
                            <p className="text-slate-600 text-base sm:text-lg mb-8 sm:mb-10 leading-relaxed font-medium">
                                Diga-nos o tema e o tempo disponível. Nossa IA vai preparar um cronograma completo para você.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Tema do Estudo</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="Ex. Python para iniciantes, Marketing Digital, Inglês, Fotografia..."
                                            className="w-full px-6 py-4 rounded-xl border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-lg text-slate-900"
                                            value={topic}
                                            onChange={(e) => setTopic(e.target.value)}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Quanto tempo você tem disponível?</label>
                                        <div className="flex flex-col sm:flex-row gap-4">
                                            <select
                                                className="flex-grow px-6 py-4 rounded-xl border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-lg bg-white text-slate-900 appearance-none cursor-pointer"
                                                value={duration}
                                                onChange={(e) => handleDurationChange(e.target.value)}
                                            >
                                                {durations.map(d => (
                                                    <option key={d} value={d}>{d}</option>
                                                ))}
                                            </select>

                                            {isManual && (
                                                <input
                                                    required
                                                    type="text"
                                                    placeholder="Digite o tempo (ex: 5 meses)"
                                                    className="flex-grow px-6 py-4 rounded-xl border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-lg text-slate-900 animate-in fade-in slide-in-from-left-2"
                                                    value={manualDuration}
                                                    onChange={(e) => setManualDuration(e.target.value)}
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <Button
                                    disabled={loading}
                                    className="w-full h-16 text-xl bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-600/20 font-bold"
                                >
                                    Gerar Meu Plano Personalizado
                                </Button>
                            </form>
                        </div>
                    </div>
                </main>

                {/* Loading Overlay */}
                <AnimatePresence>
                    {loading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-6 text-center"
                        >
                            <div className="max-w-md w-full">
                                <motion.div
                                    animate={{
                                        scale: [1, 1.1, 1],
                                        rotate: [0, 5, -5, 0]
                                    }}
                                    transition={{ repeat: Infinity, duration: 3 }}
                                    className="w-24 h-24 bg-blue-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-8 shadow-2xl shadow-blue-500/40"
                                >
                                    <Brain className="w-12 h-12" />
                                </motion.div>

                                <h2 className="text-2xl font-bold text-white mb-4">Nossa IA está criando seu plano personalizado...</h2>
                                <p className="text-slate-400 mb-10">Isso leva cerca de 10 segundos. Estamos selecionando os melhores conteúdos para você.</p>

                                <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden mb-4">
                                    <motion.div
                                        className="h-full bg-blue-500"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${loadingProgress}%` }}
                                    />
                                </div>

                                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                                    <div className="flex items-center gap-2 text-blue-400">
                                        <Clock className="w-4 h-4" />
                                        Aguarde um instante
                                    </div>
                                    <div className="text-slate-500">
                                        {Math.round(loadingProgress)}%
                                    </div>
                                </div>

                                <div className="mt-12 flex justify-center gap-8">
                                    {[Brain, Rocket, Sparkles].map((Icon, i) => (
                                        <motion.div
                                            key={i}
                                            animate={{ opacity: [0.3, 1, 0.3] }}
                                            transition={{ repeat: Infinity, duration: 2, delay: i * 0.5 }}
                                        >
                                            <Icon className="w-6 h-6 text-slate-600" />
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </PageTransition>
    );
}
