import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import salesPage from "@/lib/sales-page.html?raw";
import { initializeSalesPage } from "@/lib/sales-page";
import { initializeAdPixels } from "@/lib/ad-pixels";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Crochê Lucrativo — Bolsas e Acessórios de Crochê para Fazer em Casa e Vender Toda Semana" },
      { name: "description", content: "Receitas ilustradas de bolsas e acessórios de crochê, precificação e scripts de encomenda para montar uma renda de até R$ 800 por semana em casa." },
      { property: "og:title", content: "Crochê Lucrativo — Bolsas e Acessórios" },
      { property: "og:description", content: "Receitas ilustradas, Método 3P e acesso vitalício. Planos Básico e Completo a partir de R$ 27." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => initializeSalesPage(), []);
  useEffect(() => initializeAdPixels(), []);
  return <div dangerouslySetInnerHTML={{ __html: salesPage }} />;
}
