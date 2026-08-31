import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dany Lima | Imóveis JP - João Pessoa - PB (CRECI 19500)",
  description: "Corretora de imóveis credenciada em João Pessoa - PB. Especialista em Bessa, Jardim Oceania e região. Venda, compra e investimento com segurança.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="h-full antialiased bg-[#0b0f19] text-slate-100">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
