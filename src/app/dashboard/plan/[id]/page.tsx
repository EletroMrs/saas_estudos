import { cookies } from "next/headers";
import { redirect, notFound } from "next/navigation";
import db from "@/lib/db";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, BookOpen, Calendar, Clock, BadgeCheck } from "lucide-react";
import { TaskList } from "@/components/ui/task-list";
import { PlanActions } from "@/components/ui/plan-actions";
import { DeletePlanButton } from "@/components/ui/delete-plan-button";
import { PageTransition } from "@/components/ui/page-transition";

export const dynamic = "force-dynamic";

export default async function PlanDetailsPage({ params }: { params: { id: string } }) {
    const cookieStore = await cookies();
    const userId = cookieStore.get("auth_session")?.value;

    if (!userId) {
        redirect("/login");
    }

    const { id } = await params;

    const plan = db.prepare("SELECT * FROM plans WHERE id = ? AND user_id = ?").get(id, userId) as any;

    if (!plan) {
        notFound();
    }

    const tasks = JSON.parse(plan.tasks || "[]");

    // Helper to split content into sections if it follows the "Módulo" pattern
    const sections = plan.content.split(/\n(?=Módulo)/g);

    return (
        <PageTransition>
            <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
                <header className="bg-white border-b border-slate-200 h-16 flex items-center shrink-0 sticky top-0 z-20">
                    <div className="container mx-auto px-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" size="sm" asChild className="text-slate-900 font-bold hover:bg-slate-100 italic">
                                <Link href="/dashboard">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Dashboard
                                </Link>
                            </Button>
                            <div className="h-4 w-[1px] bg-slate-200" />
                            <span className="text-sm font-bold text-slate-500 truncate max-w-[150px] sm:max-w-[300px]">
                                {plan.topic}
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <DeletePlanButton planId={id} />
                            <div className="h-4 w-[1px] bg-slate-200 mx-1 hidden sm:block" />
                            <PlanActions topic={plan.topic} content={plan.content} />
                        </div>
                    </div>
                </header>

                <main className="flex-grow container mx-auto px-4 py-8 max-w-5xl">
                    {/* Hero Title Section */}
                    <div className="mb-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-blue-100">
                            <BadgeCheck className="w-4 h-4" />
                            Plano Gerado com Sucesso
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                            {plan.topic}
                        </h1>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-500 font-medium">
                            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                                <Calendar className="w-4 h-4 text-blue-500" />
                                Criado em: <span className="text-slate-900">{new Date(plan.created_at).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                                <Clock className="w-4 h-4 text-blue-500" />
                                Duração: <span className="text-slate-900">{plan.duration}</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Content Column */}
                        <div className="lg:col-span-2 space-y-6">
                            {sections.map((section: string, idx: number) => {
                                const lines = section.trim().split('\n');
                                const title = lines[0];
                                const content = lines.slice(1).join('\n');

                                return (
                                    <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm hover:shadow-md transition-shadow">
                                        <h2 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4 flex items-center gap-3">
                                            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white text-sm">
                                                {idx + 1}
                                            </span>
                                            {title}
                                        </h2>
                                        <div className="prose prose-slate max-w-none whitespace-pre-wrap text-slate-700 leading-relaxed font-medium">
                                            {content}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Progress Column */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-24">
                                <TaskList initialTasks={tasks} planId={id} />

                                <div className="mt-6 bg-blue-600 rounded-2xl p-6 text-white shadow-xl shadow-blue-600/20">
                                    <h3 className="font-bold text-lg mb-2">Dica de Estudo</h3>
                                    <p className="text-blue-100 text-sm leading-relaxed">
                                        Mantenha o foco em um tópico por vez. Tentar aprender tudo de uma vez pode ser exaustivo.
                                        Siga o cronograma e marque sua evolução!
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </PageTransition>
    );
}
