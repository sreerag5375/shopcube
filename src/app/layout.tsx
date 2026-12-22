import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ShopCube — Everything your business needs. All working together.",
  description:
    "Connect your operations, people, payments and customers with one platform designed to make managing your hospitality business simpler.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="2"
      className={`${bricolage.variable} ${geist.variable} h-full antialiased`}
    >
      <head>
        {/* client review and feedback widget, for the design and build phase */}
        <script
          defer
          src="https://website-feedback-eight.vercel.app/embed.js"
          data-review-host="https://website-feedback-eight.vercel.app, http://localhost:*"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
