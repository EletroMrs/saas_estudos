import { Brain, Clock, FileText } from "lucide-react";

const steps = [
    {
        icon: Brain,
        title: "1. Escolha o Tema",
        description: "Digite qualquer assunto que você queira aprender, desde programação em Python até História da Arte."
    },
    {
        icon: Clock,
        title: "2. Defina seu Tempo",
        description: "Diga quanto tempo você tem disponível por dia ou semana. Nossa IA adapta o conteúdo à sua rotina."
    },
    {
        icon: FileText,
        title: "3. Receba o Plano",
        description: "Em segundos, receba um cronograma completo com tópicos, recursos e exercícios práticos."
    }
];

export function HowItWorks() {
    return (
        <section id="como-funciona" className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">Como funciona</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Processo simples e direto para você começar a estudar o que realmente importa.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {steps.map((step, index) => (
                        <div key={index} className="relative flex flex-col items-center text-center p-6 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-6">
                                <step.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                            <p className="text-slate-600 leading-relaxed">
                                {step.description}
                            </p>

                            {/* Connector Line (Desktop only, except last item) */}
                            {index < steps.length - 1 && (
                                <div className="hidden md:block absolute top-14 left-[calc(50%+4rem)] w-[calc(100%-8rem)] h-[2px] bg-slate-200"></div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
