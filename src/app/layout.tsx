import type { Metadata, Viewport } from "next";
import "./globals.css";

// O Viewport controla a cor da barra de status do celular
export const viewport: Viewport = {
  themeColor: "#FF5722", // A cor laranja do seu ícone
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Impede o zoom acidental ao clicar em inputs
};

export const metadata: Metadata = {
  title: "TDA-DO | Motor Pessoal",
  description: "Máximo foco.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "TDA-DO",
  },
  icons: {
    apple: "/apple-icon.png",
  },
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