
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "NOVA. | Language School",
    template: "%s | NOVA Language School",
  },
  description:
    "Aprenda um novo idioma com aulas individuais, acompanhamento próximo e uma experiência de aprendizagem construída em torno dos seus objetivos.",

  applicationName: "NOVA Language School",

  keywords: [
    "NOVA Language School",
    "escola de idiomas",
    "aulas particulares de idiomas",
    "aulas individuais",
    "aprendizado de idiomas",
    "inglês",
    "francês",
  ],

  openGraph: {
    title: "NOVA. | Language School",
    description:
      "Novas línguas. Novas possibilidades. Descubra uma nova forma de aprender idiomas.",
    siteName: "NOVA Language School",
    locale: "pt_BR",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "NOVA. | Language School",
    description:
      "Descubra novas possibilidades através de um idioma.",
  },

  robots: {
    index: true,
    follow: true,
  },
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
