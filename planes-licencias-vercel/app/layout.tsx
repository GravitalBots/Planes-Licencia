import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Licencias del bot",
  description: "Planes de acceso y compra por Discord",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
