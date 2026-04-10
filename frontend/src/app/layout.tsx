import type { Metadata } from "next";
import { Sidebar } from "@/components/shell/Sidebar";
import { TopBar } from "@/components/shell/TopBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Virality MarketSim | Pro Trading Simulation",
  description: "Real-time investment simulation platform for strategy comparison and risk management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full">
      <body className="h-full font-sans antialiased text-slate-200 bg-background overflow-hidden">
        <div className="flex h-screen w-full">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            <TopBar />
            <main className="flex-1 overflow-y-auto overflow-x-hidden p-8">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
