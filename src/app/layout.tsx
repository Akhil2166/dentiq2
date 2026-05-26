import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Six B Dentaire | Cabinet Dentaire à Morlaàs",
  description:
    "Votre cabinet dentaire à Morlaàs. Des professionnels à votre écoute pour des soins dentaires d'exception : omnipratique, implantologie, parodontologie, esthétique du sourire.",
  keywords: [
    "dentiste",
    "Morlaàs",
    "cabinet dentaire",
    "implantologie",
    "parodontologie",
    "esthétique dentaire",
    "soins dentaires",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
