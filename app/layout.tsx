
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lingua | Language Experience",
  description:
    "Uma nova experiência de aprendizagem de idiomas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
