"use client";

import React from "react";
import { GeolocationProvider } from "@/context/GeolocationContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { DataProvider } from "@/context/DataContext";
import { SessionProvider } from "next-auth/react";

interface ProjectDevelopmentLayoutProps {
  children: React.ReactNode;
}
export default function ProjectDevelopmentLayout({
  children,
}: ProjectDevelopmentLayoutProps) {
  return (
    <SessionProvider>
      <DataProvider>
        <ThemeProvider>
          <GeolocationProvider>
            <section className="flex w-full">{children}</section>
          </GeolocationProvider>
        </ThemeProvider>
      </DataProvider>
    </SessionProvider>
  );
}
