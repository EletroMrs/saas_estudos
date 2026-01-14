import { CheckCircle2, Zap, Target, Layout } from "lucide-react";

const benefits = [
    {
        icon: Zap,
        title: "Economize Tempo",
        description: "Pare de perder horas procurando o que estudar. Vá direto ao ponto com um conteúdo curado."
    },
    {
        icon: Target,
        title: "Personalização Total",
        description: "Cada plano é único, criado levando em conta seu nível de conhecimento atual e objetivos."
    },
    {
        icon: Layout,
        title: "Organização Automática",
        description: "Seu cronograma já vem dividido em módulos lógicos para facilitar o progresso sequencial."
    },
    {
        icon: CheckCircle2,
        title: "Acompanhamento Real",
        description: "Marque seu progresso e veja o quanto você evoluiu em cada tópico do seu plano."
    }
];

export function Benefits() {
    return (
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">Por que usar nossa plataforma?</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Projetado para eliminar a frustração do auto-didatismo e acelerar seu aprendizado.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((item, index) => (
                        <div key={index} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                                <item.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
