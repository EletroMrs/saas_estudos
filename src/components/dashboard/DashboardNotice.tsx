"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { CheckCircle2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function DashboardNotice() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [show, setShow] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (searchParams.get("deleted")) {
            setMessage("Plano de estudos excluído com sucesso.");
            setShow(true);
            const timer = setTimeout(() => setShow(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [searchParams]);

    if (!show) return null;

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="fixed top-20 right-4 z-50 bg-white border border-slate-200 shadow-2xl rounded-2xl p-4 flex items-center gap-3 pr-12 min-w-[300px]"
                >
                    <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="font-bold text-slate-900 leading-none mb-1">Sucesso!</p>
                        <p className="text-sm text-slate-500">{message}</p>
                    </div>
                    <button
                        onClick={() => setShow(false)}
                        className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 p-1"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
