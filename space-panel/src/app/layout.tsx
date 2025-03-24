"use client";
import "./globals.css";
import { SessionProvider } from "next-auth/react";
import { GeolocationProvider } from "@/context/GeolocationContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <head>
        <title>Space Creation Panel - v1.0.1</title>
        <link
          rel='icon'
          href='https://github.com/BPM94/SCCTMD/raw/main/logos/faviconSC.png'
        />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
      </head>
      <body className={`antialiased min-h-[100vh] .noScrollBar bg-white `}>
        <SessionProvider>
          <GeolocationProvider>{children}</GeolocationProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
