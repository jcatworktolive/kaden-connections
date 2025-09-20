import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Kaden Connections — Thailand mentors for visas, housing, home builds, travel, and business",
  description: "Everything you need to make connections, work, and live in Thailand. Real help from an expat–local team.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  metadataBase: new URL("https://kadenconnections.com")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
