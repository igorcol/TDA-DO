import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TDA-DO | Motor Pessoal",
  description: "Fricção zero. Máximo foco.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="bg-background text-foreground min-h-screen antialiased">
        {/* Layout fluido: no mobile ocupa 100%, no desktop centraliza o conteúdo com elegância */}
        <div className="w-full max-w-7xl mx-auto min-h-screen relative px-4 md:px-8">
          {children}
        </div>
      </body>
    </html>
  );
}