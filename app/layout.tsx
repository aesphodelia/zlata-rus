import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "ЗЛАТА -РУСЬ | Алтайское масло холодного отжима",
  description: "Премиум масла и мука из Алтайского края. Качество Алтая - на весь мир.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={lato.variable}>
      <body
        className="antialiased"
      >
        {children}
      </body>
    </html>
  );
}
