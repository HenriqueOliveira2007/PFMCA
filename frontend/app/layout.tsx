import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "PFMCA",
  description: "Sistema ciberfísico de monitoramento microclimático, visão computacional zenital e irrigação diferencial para bancadas de mudas em casa de vegetação, desenvolvido no contexto do Programa de Melhoramento Genético da Cana-de-Açúcar (PMGCA/RIDESA — CECA/UFAL).",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-br"
      className={`${roboto.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
