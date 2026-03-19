import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "PEP TALK PET — AI Emotional Support Companion", description: "A friend who always listens. Always believes in you. And never judges." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className="h-full antialiased"><body className="min-h-full flex flex-col bg-[#1A1510] text-[#F8FAFC] font-sans">{children}</body></html>;
}
