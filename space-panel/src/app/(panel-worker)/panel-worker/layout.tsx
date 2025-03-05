"use client";

import React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ThemeProvider } from "@/context/ThemeContext";
import { DataProvider } from "@/context/DataContext";

interface PanelWorkerLayoutProps {
  children: React.ReactNode;
}
export default function PanelWorkerLayout({ children }: PanelWorkerLayoutProps) {
  const { data: session } = useSession();
  const router = useRouter();

  if (!session) {
    router.push("/");
    return null;
  }

  return (
    <ThemeProvider>
      <DataProvider>{children}</DataProvider>
    </ThemeProvider>
  );
}
