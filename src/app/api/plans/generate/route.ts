import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import db from "@/lib/db";

// Helper para converter strings de tempo em dias
function convertToDays(duration: string): string {
    const val = duration.toLowerCase();
    if (val.includes("semana")) {
        const num = parseInt(val) || 1;
        return (num * 7).toString();
    }
    if (val.includes("mês") || val.includes("meses")) {
        const num = parseInt(val) || 1;
        return (num * 30).toString();
    }
    // Se for manual ou outro formato, tenta extrair o número ou retorna como está
    const match = val.match(/\d+/);
    return match ? match[0] : "30";
}

export async function POST(req: Request) {
    try {
        const cookieStore = await cookies();
        const userId = cookieStore.get("auth_session")?.value;

        if (!userId) {
            return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
        }

        const { topic, duration } = await req.json();

        if (!topic || !duration) {
            return NextResponse.json({ error: "Tema e duração são obrigatórios" }, { status: 400 });
        }

        const webhookUrl = process.env.N8N_WEBHOOK_URL;

        if (!webhookUrl) {
            console.error("ERRO: N8N_WEBHOOK_URL não configurada no .env");
            return NextResponse.json({ error: "Configuração do servidor incompleta" }, { status: 500 });
        }

        const timeInDays = convertToDays(duration);

        // CHAMADA REAL AO n8n
        const response = await fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                subject: topic,
                time: timeInDays
            }),
        });

        if (!response.ok) {
            throw new Error(`n8n retornou erro: ${response.status}`);
        }

        const n8nData = await response.json();
        console.log("Resposta n8n recebida:", JSON.stringify(n8nData, null, 2));

        // n8n Agent retorna [ { output: { subjects: [...] } } ]
        // Tratamento robusto para diferentes formatos do n8n
        const firstItem = Array.isArray(n8nData) ? n8nData[0] : n8nData;
        const resultData = firstItem.output || firstItem;
        const subjects = resultData.subjects || [];

        if (!Array.isArray(subjects) || subjects.length === 0) {
            console.error("ERRO: O n8n não retornou o array 'subjects' no formato esperado.");
            throw new Error("Resposta do n8n em formato inesperado ou vazia");
        }

        // Formatar o conteúdo para o layout de cards (compatível com o split de "Módulo" que criamos)
        let formattedContent = "";
        const tasks = subjects.map((s: any, idx: number) => {
            const title = s.topic || `Tópico ${idx + 1}`;
            const interval = s.interval || "N/A";
            const description = s.description || "";
            const tip = s.tip || "";

            formattedContent += `Módulo ${idx + 1}: ${title}\n`;
            formattedContent += `Período: ${interval}\n\n`;
            formattedContent += `${description}\n\n`;
            formattedContent += `💡 Dica: ${tip}\n\n`;

            return {
                id: idx + 1,
                title: title,
                completed: 0
            };
        });

        // Salvar no banco
        const stmt = db.prepare(`
            INSERT INTO plans (user_id, topic, duration, content, tasks) 
            VALUES (?, ?, ?, ?, ?)
        `);

        const result = stmt.run(
            userId,
            topic,
            duration,
            formattedContent.trim(),
            JSON.stringify(tasks)
        );

        return NextResponse.json({ success: true, id: result.lastInsertRowid });
    } catch (error: any) {
        console.error("Erro ao gerar plano via n8n:", error);
        return NextResponse.json({
            error: "Falha ao conectar com a IA. Verifique se o n8n está rodando ou tente novamente."
        }, { status: 500 });
    }
}
