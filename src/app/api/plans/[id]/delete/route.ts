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

        db.prepare("DELETE FROM plans WHERE id = ? AND user_id = ?").run(id, userId);

        return NextResponse.redirect(new URL("/dashboard?deleted=true", req.url), {
            status: 303,
        });
    } catch (error) {
        console.error("Erro ao excluir plano:", error);
        return NextResponse.json({ error: "Erro interno" }, { status: 500 });
    }
}
