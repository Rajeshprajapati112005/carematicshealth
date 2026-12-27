import Script from "next/script";
import "./globals.css";

export const metadata = {"title": "Carematics Health | Your Surgery, From Search to Recovery"};
export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Script src="https://elfsightcdn.com/platform.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
