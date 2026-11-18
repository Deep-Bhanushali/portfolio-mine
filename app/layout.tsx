import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Deep Bhanushali — Software Engineer & Full Stack Developer",
  description: "Associate Software Engineer specializing in scalable full-stack web applications, real-time operational dashboards, and applied AI workflows.",
  keywords: ["Deep Bhanushali", "Software Engineer", "Associate Engineer", "Full Stack Developer", "Next.js", "React", "Node.js", "PostgreSQL", "Drizzle ORM", "TypeScript", "Redis"],
  authors: [{ name: "Deep Bhanushali" }],
  openGraph: {
    title: "Deep Bhanushali — Software Engineer & Full Stack Developer",
    description: "Associate Software Engineer specializing in scalable full-stack web applications, real-time operational dashboards, and applied AI workflows.",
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
    <html lang="en" suppressHydrationWarning className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body className="font-sans bg-[#fafafa] dark:bg-[#0b0f17] text-zinc-900 dark:text-slate-100 antialiased min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
