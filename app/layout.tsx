import type { Metadata } from "next";
import { DemoTour } from "@/components/demo/DemoTour";
import "./globals.css";

export const metadata: Metadata = {
  title: "Relay · 电商客服 Agent",
  description: "Relay 电商客服 Agent 演示 · 栖木 QIMU 女装",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <DemoTour />
      </body>
    </html>
  );
}
