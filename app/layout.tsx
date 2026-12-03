import type { Metadata } from "next";
import { Archivo_Black, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Deep Bhanushali — Software Engineer & Full-Stack Builder",
  description:
    "Associate Software Engineer specializing in scalable full-stack web applications, real-time operational dashboards, and applied AI workflows.",
  keywords: [
    "Deep Bhanushali",
    "Software Engineer",
    "Associate Engineer",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Node.js",
    "PostgreSQL",
    "Drizzle ORM",
    "TypeScript",
    "Redis",
  ],
  authors: [{ name: "Deep Bhanushali" }],
  openGraph: {
    title: "Deep Bhanushali — Software Engineer & Full-Stack Builder",
    description:
      "Associate Software Engineer specializing in scalable full-stack web applications, real-time operational dashboards, and applied AI workflows.",
    url: "https://deepbhanushali.com",
    siteName: "Deep Bhanushali Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivoBlack.variable} ${plusJakartaSans.variable} ${spaceMono.variable} scroll-smooth`}
    >
      <body className="bg-paper text-ink font-sans antialiased min-h-screen overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
