import type { Metadata } from "next";
import { ProfileProvider } from "@/components/profile/profile-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "OLÁ – De Cero a BCN · Tu llegada a Barcelona, con claridad",
  description: "Una ruta clara para organizar tus primeros pasos como estudiante internacional en Barcelona.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body><ProfileProvider>{children}</ProfileProvider></body>
    </html>
  );
}
