import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Webcraft Studio",
  description: "Professional website services for individuals and small businesses. Get your dream website built by experts in record time.",
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  icons: {
    icon: [
      { url: '/WebCraft_studio_logo.png', sizes: 'any', type: 'image/png' },
      { url: '/WebCraft_studio_logo.png', sizes: '192x192', type: 'image/png' },
      { url: '/WebCraft_studio_logo.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/WebCraft_studio_logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
