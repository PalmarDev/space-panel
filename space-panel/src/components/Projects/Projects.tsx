"use client";

import React, { useEffect } from "react";

import { FaExternalLinkAlt } from "react-icons/fa";

import { Project } from "@/utils/dataInterface";

import { Tooltip } from "@heroui/tooltip";

interface ProjectsWorkerProps {
  projects: Project[] | undefined;
}

// const bgColors = ["#848d5a", "#6b776d", "#302626", "#3b543e", "#a3a77a"];

const ProjectsWorker: React.FC<ProjectsWorkerProps> = ({ projects }) => {
  const handleProjectDevelopment = (projectId: string) => {
    window.open(`/project-development?${projectId}`, "_blank");
  };

  useEffect(() => {
    console.log("projects: ", projects);
  }, [projects]);

  return (
    <section className="flex flex-col w-full  place-self-center bgblue-300 justify-center items-center pt-8 pb-4 h-full ">
      <div className="flex flex-col bgred-200 w-[90%] p-4 rounded-3xl bg-[#f0f0ef] h-full overflow-x-auto ">
        <div className="flex bggreen-200 min-w-[400px] gap4 text-[#69664c] text-sm sm:text-lg font-bold ">
          <div className="w-full w[100px] px-6 py-2 bgpurple-300 flex justify-center items-center text-center">
            ID
          </div>
          <div className="w-full w[150px] px-6 py-2 bgorange-300 flex justify-center items-center text-center">
            Package name
          </div>
          <div className="w-full w[170px] px-6 py-2 bgyellow-200 flex justify-center items-center text-center">
            Project Manager
          </div>
        </div>
        <div className="flex flex-col text-xs min-w-[400px]  overflow-y-auto .noScrollBar h-full bgred-200 sm:text-sm md:text-base w-full bgslate-400 gap-4 py-4 px4 ">
          <div className="flex flex-col gap-8  w-full bgrose-400 p-2 overflow-y-auto .noScrollBar ">
            {projects && projects.length === 0 ? (
              <p className="text-lg text-center text-black">
                No projects found
              </p>
            ) : (
              projects?.map((project, index) => (
                <div
                  className={`min-h-[100px] max-h-[100px] flex  ${
                    index % 2 === 0
                      ? `border-4 border-[#848d5a] text-black`
                      : "bg-[#848d5a] text-white"
                  } rounded-3xl w-full relative`}
                  key={index}
                >
                  <div className="bgred-300 absolute top-3 left-3">
                    <Tooltip
                      content="Visit project's page"
                      className="bg-[#6b776d] text-xs rounded-md"
                    >
                      <FaExternalLinkAlt
                        className={`text-lg  cursor-pointer ${
                          index % 2 === 0 ? "text-gray-500" : "text-gray-200 p1"
                        }`}
                        onClick={() => handleProjectDevelopment(project._id)}
                      />
                    </Tooltip>
                  </div>
                  <div className="flex w-full">
                    <div className="w-full h-full  flex justify-center items-center">
                      {project.name}
                    </div>
                    <div className="flex w-full overflow-y-auto noScrollBar    flex-col justifycenter items-center text-center gap1 py-2">
                      <p className="text-sm">
                        {project.description.name} {project.description.type}
                      </p>
                      <div className="flex max-sm:flex-col gap-1 text-sm">
                        {project.description.areas.map((area, index) => (
                          <p key={index}>{area}</p>
                        ))}
                      </div>
                      <div className="flex flex-col  text-xs text-center">
                        {project.description.extras[0]
                          .split(",")
                          .map((extra, index) => (
                            <p key={index}>{extra.trim()}</p>
                          ))}
                      </div>
                    </div>
                    <div className="flex w-full h-full  justify-center items-center overflow-x-auto noScrollBar">
                      {project.team.pm !== null
                        ? project.team.pm.name + " " + project.team.pm.lastname
                        : "Not assigned yet"}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsWorker;
