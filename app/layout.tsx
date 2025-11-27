import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";

const inter = Inter({ subsets: ["latin"] });




export const metadata: Metadata = {
  title: "Eduardo Cueva Carpio | Ingeniero de Sistemas & Developer",
  description: "Portafolio profesional de Eduardo Cueva Carpio. Estudiante de Ingeniería de Sistemas (VI Ciclo), desarrollador Full Stack especializado en React, Next.js y Java Spring Boot.",
  keywords: ["Desarrollador Web", "Ingeniero de Sistemas", "React", "Next.js", "Java", "Spring Boot", "Portafolio"],
  authors: [{ name: "Eduardo Cueva Carpio" }],
  themeColor: "#F9F9F7", 
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-pt-24">
      <body
        className={`${inter.className} antialiased`}>
          <Navbar />
        {children}
      </body>
    </html>
  );
}
