import { Marcellus, Manrope } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const display = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const body = Manrope({ subsets: ["latin"] });

export const metadata = { title: "Keystead", description: "Rent and book homes" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" className={display.variable}>
      <body className={body.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
