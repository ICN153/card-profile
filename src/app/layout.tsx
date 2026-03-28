import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meu Projeto",
  description: "Projeto com Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex flex-col bg-zinc-50">{children}</body>
    </html>
  );
}
