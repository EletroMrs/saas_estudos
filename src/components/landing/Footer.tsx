import Link from "next/link";
import { BookOpen } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-white border-t border-slate-100 py-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                            <BookOpen className="w-5 h-5" />
                        </div>
                        <span className="text-xl font-bold text-slate-900">StudyPlan.AI</span>
                    </div>

                    <div className="flex gap-8 text-sm text-slate-600">
                        <Link href="#" className="hover:text-blue-600 transition-colors">Termos</Link>
                        <Link href="#" className="hover:text-blue-600 transition-colors">Privacidade</Link>
                        <Link href="#" className="hover:text-blue-600 transition-colors">Contato</Link>
                    </div>

                    <div className="text-sm text-slate-400">
                        © 2024 StudyPlan.AI. Todos os direitos reservados.
                    </div>
                </div>
            </div>
        </footer>
    );
}
