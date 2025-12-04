import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import MobileNav from "@/components/layout/MobileNav";
import AiAssistant from "@/components/ai/AiAssistant";

const nunito = Nunito({ subsets: ["latin", "vietnamese"] });

export const metadata: Metadata = {
  title: "Asking.vn - Cộng đồng Mẹ & Bé",
  description: "Chia sẻ kiến thức, kinh nghiệm chăm sóc bé và gia đình.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className={`${nunito.className} bg-gray-50 text-gray-800 pb-20 md:pb-0`}>
        <Navbar />
        <main className="min-h-screen pt-16">
          {children}
        </main>
        <MobileNav />
        <AiAssistant />
      </body>
    </html>
  );
}