import Script from "next/script";
import "./globals.css";

// Fonts (Mulish, Playfair Display) load from Google Fonts CDN via the theme's inline CSS.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" /></head>
      <body suppressHydrationWarning>{children}  <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
