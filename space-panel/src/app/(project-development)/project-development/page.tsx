"use client";

import React from "react";
import dynamic from "next/dynamic";

const ProjectDevelopment = dynamic(
  () => import("@/components/ProjectDevelopment/ProjectDevelopment"),
  { ssr: false }
);

const ProjectDevelopmentPage: React.FC = () => {
  return <ProjectDevelopment />;
};

export default ProjectDevelopmentPage;
