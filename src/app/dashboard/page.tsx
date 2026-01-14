import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import db from "@/lib/db";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus, BookOpen, LogOut, Calendar, Clock, ChevronRight, LayoutDashboard, Sparkles } from "lucide-react";
import { ProgressBadge } from "@/components/ui/progress-badge";
import { PageTransition } from "@/components/ui/page-transition";
import { DashboardNotice } from "@/components/dashboard/DashboardNotice";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("auth_session")?.value;

    if (!userId) {
        redirect("/login");
    }

    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(userId) as any;

    if (!user) {
        redirect("/login");
    }

    const plans = db.prepare(`
    SELECT *, 
    (SELECT COUNT(*) FROM json_each(tasks)) as total_tasks,
    (SELECT COUNT(*) FROM json_each(tasks) WHERE json_extract(value, '$.completed') = 1) as completed_tasks
    FROM plans 
    WHERE user_id = ? 
    ORDER BY created_at DESC
  `).all(userId) as any[];

    return (
        <PageTransition>
            <DashboardNotice />
            <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
                <header className="bg-white border-b border-slate-200 h-16 flex items-center shrink-0 fixed top-0 w-full z-10 transition-all duration-300">
                    <div className="container mx-auto px-4 flex items-center justify-between">
                        <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-md shadow-blue-600/10">
                                <BookOpen className="w-5 h-5" />
                            </div>
                            <span className="text-xl font-bold text-slate-900 tracking-tight">StudyPlan.AI</span>
                        </Link>

                        <div className="flex items-center gap-4">
                            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-full border border-slate-100">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                <span className="text-xs font-bold text-slate-700">
                                    {user.name}
                                </span>
                            </div>
                            <form action="/api/auth/logout" method="POST">
                                <Button variant="ghost" size="sm" className="text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors">
                                    <LogOut className="w-4 h-4" />
                                    <span className="ml-2 hidden sm:inline font-bold">Sair</span>
                                </Button>
                            </form>
                        </div>
                    </div>
                </header>

                <main className="flex-grow container mx-auto px-4 pt-24 pb-12">
                    <div className="mb-10 animate-in fade-in slide-in-from-bottom-2 duration-700">
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">
                            Olá, {user.name.split(' ')[0]}! 👋
                        </h1>
                        <p className="text-slate-600 text-lg">Pronto para aprender algo novo hoje? Seu progresso está incrível!</p>
                    </div>

                    <div className="grid lg:grid-cols-4 gap-8">
                        {/* Sidebar / Stats */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Ações Rápidas</h2>
                                <Button asChild className="w-full justify-start h-14 mb-3 bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20 font-bold group">
                                    <Link href="/dashboard/new">
                                        <Plus className="w-5 h-5 mr-3 group-hover:rotate-90 transition-transform duration-300" />
                                        Criar Novo Plano
                                    </Link>
                                </Button>
                                <Button variant="outline" asChild className="w-full justify-start h-14 font-bold">
                                    <Link href="/dashboard">
                                        <LayoutDashboard className="w-5 h-5 mr-3 text-blue-600" />
                                        Meu Dashboard
                                    </Link>
                                </Button>
                            </div>

                            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-3xl text-white shadow-2xl shadow-blue-600/30 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Sparkles className="w-24 h-24 -mr-8 -mt-8" />
                                </div>
                                <h3 className="font-bold text-lg mb-2 relative z-10">Status de Estudos</h3>
                                <p className="text-blue-100 text-sm italic mb-6 relative z-10 leading-relaxed">
                                    "A jornada de mil milhas começa com um único passo."
                                </p>
                                <div className="pt-6 border-t border-blue-500/50 flex justify-between items-end relative z-10">
                                    <div>
                                        <p className="text-xs text-blue-200 font-bold uppercase tracking-wider mb-1">Planos Ativos</p>
                                        <p className="text-4xl font-extrabold tracking-tight">{plans.length}</p>
                                    </div>
                                    <div className="bg-white/10 p-2 rounded-xl">
                                        <Clock className="w-6 h-6" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Main Content / Plan List */}
                        <div className="lg:col-span-3">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-slate-900 border-l-4 border-blue-600 pl-4">Seus Planos Recentes</h2>
                                <span className="text-sm font-bold text-slate-400">{plans.length} planos</span>
                            </div>

                            {plans.length === 0 ? (
                                <div className="bg-white rounded-3xl border-2 border-dashed border-slate-200 py-20 px-4 text-center">
                                    <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-6 shadow-inner">
                                        <Plus className="w-12 h-12" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Hora de começar!</h2>
                                    <p className="text-slate-500 max-w-sm mx-auto mb-10 text-lg">
                                        Você ainda não tem nenhum plano de estudos. Que tal criar o primeiro com nossa IA agora mesmo?
                                    </p>
                                    <Button asChild size="lg" className="px-12 h-14 text-lg shadow-xl shadow-blue-600/20 font-bold">
                                        <Link href="/dashboard/new">
                                            Gerar Meu Primeiro Plano
                                        </Link>
                                    </Button>
                                </div>
                            ) : (
                                <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
                                    {plans.map((plan, idx) => {
                                        const percentage = plan.total_tasks > 0
                                            ? Math.round((plan.completed_tasks / plan.total_tasks) * 100)
                                            : 0;
                                        const date = new Date(plan.created_at).toLocaleDateString('pt-BR');

                                        return (
                                            <div
                                                key={plan.id}
                                                className="group bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-8 flex flex-col animate-in fade-in slide-in-from-bottom-4"
                                                style={{ animationDelay: `${idx * 100}ms` }}
                                            >
                                                <div className="flex justify-between items-start mb-6">
                                                    <div className="bg-blue-50 p-3 rounded-2xl text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                                        <BookOpen className="w-6 h-6" />
                                                    </div>
                                                    <div className="flex items-center gap-1.5 text-[11px] uppercase font-extrabold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                                                        <Calendar className="w-3.5 h-3.5" />
                                                        {date}
                                                    </div>
                                                </div>

                                                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors tracking-tight line-clamp-2">
                                                    {plan.topic}
                                                </h3>

                                                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 font-medium mb-8">
                                                    <div className="flex items-center gap-2">
                                                        <Clock className="w-4.5 h-4.5 text-blue-500" />
                                                        {plan.duration}
                                                    </div>
                                                    <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
                                                    <div className="bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100 italic">
                                                        {plan.total_tasks} lições
                                                    </div>
                                                </div>

                                                <div className="mt-auto pt-6 border-t border-slate-50">
                                                    <div className="mb-6">
                                                        <div className="flex justify-between text-xs font-bold text-slate-500 mb-2.5 uppercase tracking-wider">
                                                            <span>Seu Progresso</span>
                                                            <span className="text-blue-600">{percentage}%</span>
                                                        </div>
                                                        <ProgressBadge percentage={percentage} />
                                                    </div>

                                                    <Button asChild variant="secondary" className="w-full h-12 rounded-2xl group/btn font-bold hover:bg-slate-900 hover:text-white transition-all duration-300 border-none">
                                                        <Link href={`/dashboard/plan/${plan.id}`} className="flex items-center justify-center">
                                                            Ver Plano Completo
                                                            <ChevronRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                                                        </Link>
                                                    </Button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </PageTransition>
    );
}
