import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/navbar";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ResumeAI · Free AI Resume Analyzer",
  description:
    "Upload your resume and get an instant AI score, ATS check, job match and rewrite suggestions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="print:hidden border-t border-border py-6 text-center text-sm text-muted">
          Built with Next.js, TypeScript, Prisma &amp; free LLMs
        </footer>
      </body>
    </html>
  );
}
