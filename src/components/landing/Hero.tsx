import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-white pt-24 pb-32">
            <div className="container mx-auto px-4 text-center">
                <div className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600 mb-8 border border-blue-100">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Inteligência Artificial aplicada aos estudos
                </div>

                <h1 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl mb-6">
                    Aprenda qualquer coisa com um plano <span className="text-blue-600">feito sob medida</span> para você
                </h1>

                <p className="mx-auto max-w-2xl text-lg text-slate-600 mb-10">
                    Diga o que você quer aprender e quanto tempo tem. Nossa IA cria um cronograma detalhado,
                    recursos curados e exercícios práticos para você dominar o assunto.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Button asChild className="h-12 px-8 text-lg bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20">
                        <Link href="/register">
                            Começar Agora
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                    <Button asChild className="h-12 px-8 text-lg bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 shadow-sm">
                        <Link href="#como-funciona">
                            Ver como funciona
                        </Link>
                    </Button>
                </div>

                {/* Abstract Image/Visualization Placeholder */}
                <div className="mt-20 relative mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-slate-50/50 p-2 shadow-2xl backdrop-blur-sm sm:p-4">
                    <div className="rounded-xl bg-white p-4 shadow-sm border border-slate-100 aspect-video flex items-center justify-center overflow-hidden">
                        <div className="text-slate-300 text-center">
                            <p className="text-sm">Interface Preview / Dashboard Example</p>
                            {/* In a real app, I'd put a nice screenshot here or a generated image */}
                            <div className="mt-4 flex gap-2 justify-center opacity-50">
                                <div className="h-8 w-8 rounded-full bg-slate-200"></div>
                                <div className="h-2 w-32 rounded bg-slate-200 my-auto"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Background decorations */}
            <div className="absolute -top-24 right-0 -z-10 h-96 w-96 rounded-full bg-blue-50 blur-3xl opacity-50"></div>
            <div className="absolute top-1/2 left-0 -z-10 h-96 w-96 rounded-full bg-purple-50 blur-3xl opacity-50"></div>
        </section>
    );
}
