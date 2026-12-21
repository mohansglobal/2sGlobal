import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "2S Global Technologies Ltd. — Enterprise Software, ERP & Applied AI",
  description:
    "2S Global Technologies Ltd. builds custom software platforms, enterprise ERP systems, commerce engines, and applied AI workflows across six global engineering hubs.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink font-body antialiased selection:bg-primary selection:text-on-primary">
        {children}
      </body>
    </html>
  );
}
