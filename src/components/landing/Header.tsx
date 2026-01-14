import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                        <BookOpen className="w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold text-slate-900 tracking-tight">StudyPlan.AI</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                    <Link href="#como-funciona" className="hover:text-blue-600 transition-colors">Como funciona</Link>
                    <Link href="#beneficios" className="hover:text-blue-600 transition-colors">Benefícios</Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors hidden sm:block">
                        Entrar
                    </Link>
                    <Button asChild size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <Link href="/register">
                            Começar Grátis
                        </Link>
                    </Button>
                </div>
            </div>
        </header>
    );
}
