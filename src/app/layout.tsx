import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

export const metadata: Metadata = {
  title: "Divakar Ravi | AI, Embedded Systems & IoT Developer",
  description:
    "Portfolio of Divakar Ravi — Computer Science student passionate about AI, Embedded Systems, Robotics, Computer Vision, and IoT. Building intelligent real-world systems.",
  keywords: [
    "Divakar Ravi",
    "AI Developer",
    "Embedded Systems",
    "Robotics",
    "Computer Vision",
    "IoT",
    "Raspberry Pi",
    "TensorFlow",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: "Divakar Ravi" }],
  robots: "index, follow",
  openGraph: {
    title: "Divakar Ravi | AI, Embedded Systems & IoT Developer",
    description:
      "Building intelligent real-world systems with AI, robotics, computer vision, and embedded technologies.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
