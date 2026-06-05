import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Salient Pro — Premium WordPress & HTML Themes",
  description: "Discover Salient Pro — stunning, high-performance WordPress themes built for creatives, agencies, and businesses. 65+ elements, 400+ templates, lifetime updates.",
  keywords: "Salient Pro, WordPress theme, premium theme, creative theme, agency theme, ThemeForest",
  openGraph: {
    title: "Salient Pro — Premium WordPress & HTML Themes",
    description: "Stunning premium themes for creatives, agencies & businesses. Fast, flexible, and beautiful by design.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
