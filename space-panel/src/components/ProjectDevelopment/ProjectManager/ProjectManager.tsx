"use client";

import React, { useEffect, useState } from "react";
import PanelPM from "./PanelPM";
import PanelDS from "./PanelDS";
import PanelQA from "./PanelQA";

import { Project, Development, File } from "@/utils/dataInterface";

import { apiService } from "@/services/apiServices";

interface ProjectManagerProps {
  role: string | undefined;
  project: Project | null;
  userId: string | undefined;
  designerFiles: File[] | null;
  setDesignerFiles: React.Dispatch<React.SetStateAction<File[] | null>>;
}

const ProjectManager: React.FC<ProjectManagerProps> = ({
  role,
  project,
  userId,
  designerFiles,
  setDesignerFiles,
}) => {
  const [development, setDevelopment] = useState<Development | null>(null);

  useEffect(() => {
    if (project) {
      const fetchDevelopment = async () => {
        try {
          const projectId = project._id;
          const response: { message: string; development: Development } =
            await apiService.getDevelopmentByProjectId(projectId);
          if (response.message === "Development found") {
            setDevelopment(response.development);
          }
        } catch (error) {
          console.error("Error fetching development:", error);
        }
      };
      fetchDevelopment();
    }
  }, [project]);
  return (
    <div className="flex flex-col w-full">
      <PanelPM
        role={role}
        project={project}
        userId={userId}
        development={development}
      />

      <PanelDS
        role={role}
        project={project}
        userId={userId}
        development={development}
        designerFiles={designerFiles}
        setDesignerFiles={setDesignerFiles}
      />
      <PanelQA
        role={role}
        project={project}
        userId={userId}
        development={development}
      />
    </div>
  );
};

export default ProjectManager;
