"use client";

import React from "react";
import { GeolocationProvider } from "@/context/GeolocationContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { DataProvider } from "@/context/DataContext";
import { SessionProvider } from "next-auth/react";

interface PanelWorkerLayoutProps {
  children: React.ReactNode;
}
export default function PanelWorkerLayout({
  children,
}: PanelWorkerLayoutProps) {
  return (
    <SessionProvider>
      <DataProvider>
        <ThemeProvider>
          <GeolocationProvider>
            <section className="flex w-full bg-blue300 h-screen">
              {children}
            </section>
          </GeolocationProvider>
        </ThemeProvider>
      </DataProvider>
    </SessionProvider>
  );
}
