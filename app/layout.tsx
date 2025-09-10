import type { Metadata } from "next";
import "./globals.css";
import "antd/dist/reset.css"; // ✅ import Ant Design styles

export const metadata: Metadata = {
  title: "My Fullstack App",
  description: "Demo with Next.js + AntD",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
