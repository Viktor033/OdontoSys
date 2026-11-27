import type { Metadata } from "next";
import "./globals.css";
import LayoutWrapper from "../components/layout/LayoutWrapper";

export const metadata: Metadata = {
  title: "Sistema Odonto SaaS",
  description: "Gestión de consultorios odontológicos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <body>
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}