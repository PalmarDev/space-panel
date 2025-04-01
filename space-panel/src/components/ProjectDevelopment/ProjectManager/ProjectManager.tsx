"use client";

import React from "react";
import PanelPM from "./PanelPM";
import PanelDS from "./PanelDS";
import PanelQA from "./PanelQA";

import { Project } from "@/utils/dataInterface";

interface ProjectManagerProps {
  role: string | undefined;
  project: Project | null;
}

const ProjectManager: React.FC<ProjectManagerProps> = ({ role, project }) => {
  return (
    <div className="flex flex-col w-full">
      {(role === "PM" || role === "ADMIN") && (
        <PanelPM role={role} project={project} />
      )}
      {(role === "DS" || role === "ADMIN") && <PanelDS role={role} />}
      {(role === "QA" || role === "ADMIN") && <PanelQA role={role} />}
    </div>
  );
};

export default ProjectManager;
