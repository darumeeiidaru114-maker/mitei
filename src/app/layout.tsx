import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "~* mitei *~",
  description: "mitei",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full">
      <body className="flex min-h-full flex-col overflow-x-hidden">{children}</body>
    </html>
  );
}
