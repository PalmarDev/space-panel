"use client";

import React from "react";
import PanelPM from "./PanelPM";
import PanelDS from "./PanelDS";
import PanelQA from "./PanelQA";

interface ProjectManagerProps {
  role: string | undefined;
  projectId: string | undefined;
}

const ProjectManager: React.FC<ProjectManagerProps> = ({ role, projectId }) => {
  return (
    <div className="flex flex-col w-full">
      {(role === "PM" || role === "ADMIN") && (
        <PanelPM role={role} projectId={projectId} />
      )}
      {(role === "DS" || role === "ADMIN") && <PanelDS role={role} />}
      {(role === "QA" || role === "ADMIN") && <PanelQA role={role} />}
    </div>
  );
};

export default ProjectManager;
