"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { BookOpen, Loader2, ArrowLeft } from "lucide-react";
import { PageTransition } from "@/components/ui/page-transition";

export default function RegisterPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (formData.password !== formData.confirmPassword) {
            setError("As senhas não coincidem");
            return;
        }

        setLoading(true);

        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Erro ao criar conta");
            }

            router.push("/login?registered=true");
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <PageTransition>
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 py-12">
                <Link href="/" className="flex items-center gap-2 mb-8 hover:opacity-80 transition-opacity">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                        <BookOpen className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold text-slate-900 tracking-tight">StudyPlan.AI</span>
                </Link>

                <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200 p-8 sm:p-10">
                    <h1 className="text-2xl font-bold text-slate-900 mb-2 text-center">Criar sua conta</h1>
                    <p className="text-slate-600 text-center mb-8">Comece hoje a sua jornada de aprendizado personalizado.</p>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-1">
                            <label className="block text-sm font-bold text-slate-700 ml-1">Nome de usuário</label>
                            <input
                                required
                                type="text"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-slate-900"
                                placeholder="Seu nome"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="block text-sm font-bold text-slate-700 ml-1">E-mail</label>
                            <input
                                required
                                type="email"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-slate-900"
                                placeholder="exemplo@email.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="block text-sm font-bold text-slate-700 ml-1">Senha</label>
                            <input
                                required
                                type="password"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-slate-900"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="block text-sm font-bold text-slate-700 ml-1">Confirmar Senha</label>
                            <input
                                required
                                type="password"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-slate-900"
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            />
                        </div>

                        <Button disabled={loading} type="submit" className="w-full h-14 text-lg mt-4 shadow-lg shadow-blue-600/10 font-bold">
                            {loading ? <Loader2 className="animate-spin" /> : "Criar minha conta"}
                        </Button>
                    </form>

                    <p className="mt-8 text-center text-sm text-slate-600">
                        Já tem conta?{" "}
                        <Link href="/login" className="text-blue-600 font-bold hover:underline">
                            Faça login
                        </Link>
                    </p>
                </div>

                <Link href="/" className="mt-8 flex items-center gap-2 text-slate-400 text-sm hover:text-slate-600 transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Voltar para o início
                </Link>
            </div>
        </PageTransition>
    );
}
