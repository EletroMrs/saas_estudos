"use client";

import { Trash2 } from "lucide-react";
import { Button } from "./button";

export function DeletePlanButton({ planId }: { planId: string }) {
    const handleDelete = async (e: React.FormEvent) => {
        if (!confirm("Tem certeza que deseja excluir este plano? Esta ação não pode ser desfeita.")) {
            e.preventDefault();
        }
    };

    return (
        <form action={`/api/plans/${planId}/delete`} method="POST" onSubmit={handleDelete}>
            <Button variant="ghost" size="sm" className="text-red-500 hover:bg-red-50 hover:text-red-700 transition-colors" type="submit">
                <Trash2 className="w-4 h-4 ml-1" />
                <span className="ml-2 hidden sm:inline">Excluir Plano</span>
            </Button>
        </form>
    );
}
