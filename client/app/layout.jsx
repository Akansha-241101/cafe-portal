import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import Nav from "./components/Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Coffee Mustache Admin",
  description: "Minimal cafe admin learning app",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50">
        <Providers>
          <div className="mx-auto w-full max-w-3xl px-4 py-8">
            <h1 className="mb-2 text-2xl font-bold text-gray-800">
              Coffee Mustache Admin
            </h1>
            <Nav />
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
