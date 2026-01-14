import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import db from "@/lib/db";

export async function POST(req: Request, { params }: { params: { id: string } }) {
    try {
        const cookieStore = await cookies();
        const userId = cookieStore.get("auth_session")?.value;

        if (!userId) {
            return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
        }

        const { id } = await params;
        const { taskId } = await req.json();

        const plan = db.prepare("SELECT tasks FROM plans WHERE id = ? AND user_id = ?").get(id, userId) as any;

        if (!plan) {
            return NextResponse.json({ error: "Plano não encontrado" }, { status: 404 });
        }

        let tasks = JSON.parse(plan.tasks || "[]");
        tasks = tasks.map((t: any) =>
            t.id === taskId ? { ...t, completed: t.completed ? 0 : 1 } : t
        );

        db.prepare("UPDATE plans SET tasks = ? WHERE id = ? AND user_id = ?").run(JSON.stringify(tasks), id, userId);

        return NextResponse.json({ success: true, tasks });
    } catch (error) {
        console.error("Erro ao atualizar tarefa:", error);
        return NextResponse.json({ error: "Erro interno" }, { status: 500 });
    }
}
