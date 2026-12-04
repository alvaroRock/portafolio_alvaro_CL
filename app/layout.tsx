import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
const font = Bricolage_Grotesque({ subsets: ["latin"], weight: ["400", "600", "800"] });
export const metadata: Metadata = { title: "Álvaro Cáceres Leiva· Ingeniero en Informática Empresarial", description: "Integración de ERP, desarrollo de software y automatización con IA." };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="es"><body className={font.className}>{children}</body></html>;
}
