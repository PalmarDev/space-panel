// "use client";

// import { DataProvider } from "@/context/DataContext";
// import { ThemeProvider } from "@/context/ThemeContext";
// import { ReactNode } from "react";

// import NavbarWorker from "@/components/NavbarWorker";

// // import AsideWorker from "@/components/AsideWorker";
// // import ChatModal from "@/components/ChatModal";

// interface WorkerPanelLayout {
//   children: ReactNode;
// }

// export default function ProyectDevelopmentLayout({ children }: WorkerPanelLayout) {

//   return (
//     <DataProvider>
//       <ThemeProvider>
//         <section className="flex w-full bgred-300 relative flex-col ">
//         <NavbarWorker />
//           {children}
//         </section>
//       </ThemeProvider>
//     </DataProvider>
//   );
// }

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
            <section className="flex w-full bg-blue300 h-screen">
              {children}
            </section>
          </GeolocationProvider>
        </ThemeProvider>
      </DataProvider>
    </SessionProvider>
  );
}
