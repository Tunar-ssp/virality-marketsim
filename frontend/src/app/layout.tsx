import type { Metadata } from "next";
import { Sidebar } from "@/components/shell/Sidebar";
import { TopBar } from "@/components/shell/TopBar";
import { AIAssistant } from "@/components/shell/AIAssistant";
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
      <body className="h-full font-sans antialiased text-slate-200 bg-background overflow-hidden selection:bg-primary/30">
        <div className="flex h-screen w-full relative overflow-hidden bg-background">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0 relative">
            <TopBar />
            <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 lg:p-10 border-l border-border-muted">
              <div className="max-w-[1700px] mx-auto min-h-full animate-pro-fade">
                {children}
              </div>
            </main>
          </div>
          <AIAssistant />
        </div>
      </body>
    </html>
  );
}
