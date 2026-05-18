import "./globals.css";
import { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AIChat from "../components/AIChat";

export const metadata = {
  title: "MediCare Plus | World-Class Healthcare",
  description:
    "MediCare Plus Hospital — Premier multi-specialty hospital in Prayagraj offering comprehensive healthcare with cutting-edge technology and compassionate care.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="font-body bg-navy-950 text-slate-200 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <AIChat />
      </body>
    </html>
  );
}
