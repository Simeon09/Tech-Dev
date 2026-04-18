import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import "./globals.css";
import ResponsiveNavbar from "./component/Home/Navbar/ResponsiveNavbar";
import Footer from "./component/Home/Footer/Footer";
import ScrolltoTop from "./component/Helper/ScrolltoTop";

const font = Rethink_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});
// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Startup landingpage",
  description: "first nextjs landingpage",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${font.className} antialiased`}>
      <body className="min-h-full flex flex-col">
        <ResponsiveNavbar />
        {children}
      </body>
      <Footer />
      <ScrolltoTop />
    </html>
  );
}
