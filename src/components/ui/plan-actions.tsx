"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Copy, Check, Loader2 } from "lucide-react";
import jsPDF from "jspdf";

export function PlanActions({
    topic,
    content
}: {
    topic: string;
    content: string
}) {
    const [copied, setCopied] = useState(false);
    const [downloading, setDownloading] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(`${topic}\n\n${content}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Erro ao copiar:", err);
        }
    };

    const handleDownloadPDF = () => {
        setDownloading(true);
        try {
            const doc = new jsPDF();
            const margin = 20;
            const pageWidth = doc.internal.pageSize.getWidth();

            // Header
            doc.setFont("helvetica", "bold");
            doc.setFontSize(24);
            doc.setTextColor(37, 99, 235); // Blue-600
            doc.text("StudyPlan.AI", margin, 25);

            doc.setFontSize(10);
            doc.setTextColor(150);
            doc.text("SEU PLANO DE ESTUDOS PERSONALIZADO", margin, 32);

            // Divider
            doc.setDrawColor(220);
            doc.setLineWidth(0.5);
            doc.line(margin, 38, pageWidth - margin, 38);

            // Title
            doc.setFontSize(20);
            doc.setTextColor(30);
            doc.text(topic, margin, 55);

            // Details Info
            doc.setFontSize(10);
            doc.setTextColor(100);
            doc.text(`Data: ${new Date().toLocaleDateString()}`, margin, 65);

            // Content
            doc.setFont("helvetica", "normal");
            doc.setFontSize(11);
            doc.setTextColor(60);
            doc.setLineHeightFactor(1.5);

            const splitText = doc.splitTextToSize(content, pageWidth - (margin * 2));
            doc.text(splitText, margin, 80);

            // Footer
            const pageCount = doc.getNumberOfPages();
            for (let i = 1; i <= pageCount; i++) {
                doc.setPage(i);
                doc.setFontSize(8);
                doc.setTextColor(180);
                doc.text(
                    `Gerado por StudyPlan.AI - ${new Date().toLocaleDateString()}`,
                    pageWidth / 2,
                    doc.internal.pageSize.getHeight() - 10,
                    { align: "center" }
                );
            }

            doc.save(`Plano_de_Estudos_${topic.replace(/\s+/g, '_')}.pdf`);
        } catch (err) {
            console.error("Erro ao gerar PDF:", err);
            alert("Erro ao gerar PDF.");
        } finally {
            setDownloading(false);
        }
    };

    return (
        <div className="flex items-center gap-2">
            <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
                className="hidden sm:flex"
            >
                {copied ? (
                    <>
                        <Check className="w-4 h-4 mr-2" />
                        Copiado
                    </>
                ) : (
                    <>
                        <Copy className="w-4 h-4 mr-2" />
                        Copiar
                    </>
                )}
            </Button>
            <Button
                size="sm"
                onClick={handleDownloadPDF}
                disabled={downloading}
                className="bg-blue-600 hover:bg-blue-700"
            >
                {downloading ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : (
                    <Download className="w-4 h-4 mr-2" />
                )}
                PDF
            </Button>
        </div>
    );
}
