import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import WhatsAppButton from "./components/whatsapp";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // add only the weights you use
  variable: "--font-poppins", // optional, needed for Tailwind/CSS variables
});

export const metadata: Metadata = {
  title: "Dotvisible",
  description: "",
  icons: {
    icon: "/images/favicon.svg",
    shortcut: "/images/favicon.svg",
    apple: "/images/favicon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={` ${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col relative">
        <div className="absolute top-0 left-0 w-full h-5 z-100 text-center bg-black text-white">
          {" "}
          Site under maintainance
        </div>
        <Navbar />

        {children}
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  );
}
