import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eternal Beauty - Clinique Esthétique Paris",
  description: "Votre allié esthétique de confiance à Paris",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-[#efefef]">{children}</body>
    </html>
  );
}
