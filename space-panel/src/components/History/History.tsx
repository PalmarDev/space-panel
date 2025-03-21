"use client";

import React, { useEffect, useState } from "react";

import { FaSearch } from "react-icons/fa";
import { FaExternalLinkAlt } from "react-icons/fa";

import { MdOutlineFolderCopy } from "react-icons/md";
// import { LuFolderCheck } from "react-icons/lu";
import { LuFolderClock } from "react-icons/lu";
import { LuFolderSync } from "react-icons/lu";
import { LuFolderSymlink } from "react-icons/lu";

import { Project } from "@/utils/dataInterface";

import { Tooltip } from "@heroui/tooltip";

const typeProjects = [
  {
    name: "All Projects",
    icon: <MdOutlineFolderCopy className="" />,
  },
  {
    name: "Development",
    icon: <LuFolderClock className="" />,
  },
  {
    name: "Completed",
    icon: <LuFolderSync className="" />,
  },
  {
    name: "Canceled",
    icon: <LuFolderSymlink className="" />,
  },
];

interface HistoryProps {
  projects: Project[];
}

// const bgColors = ["#848d5a", "#6b776d", "#302626", "#3b543e"];

export const History: React.FC<HistoryProps> = ({ projects }) => {
  const [currentProjects, setCurrentProjects] = useState<string | null>(
    "All Projects"
  );

  useEffect(() => {
    console.log("projects in History: ", projects);
  }, [projects]);

  const handleProjectDevelopment = (projectId: string) => {
    window.open(`/project-development?${projectId}`, "_blank");
  };

  return (
    <div className="flex flex-col w-[90%] h-full place-self-center bgred-200  gap-2 ">
      <div className="flex overflow-x-scroll noScrollBar  place-self-center border-[#6b776d] border-2 text-[#6b776d] rounded-md p2 w-[90%] max-w-[335px]">
        {typeProjects.map((project, index) => (
          <div className={`flex justify-center items-center p-1 `} key={index}>
            <p
              className={`${
                currentProjects === project.name
                  ? "bg-[#6b776d] text-white rounded-md"
                  : ""
              } text-xs transition-all duration-300 select-none flex flex-col text-center justify-center items-center p-2 cursor-pointer whitespace-nowrap  `}
              onClick={() => {
                setCurrentProjects(project.name);
              }}
            >
              <span className="text-lg">{project.icon}</span>
              {project.name}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col  h-[80%]  w-full bgpurple-400 overflowy-hidden place-self-center rounded-md border border-[#6b776d] ">
        <div className="w-full flex justify-center p-2 py6 items-center  border-b border-b-[#6b776d] bgblue-800 gap-2 py-2 h[100px]">
          <div className="flex  w-full max-w-[400px] bggreen-400rounded-md ">
            <div className="flex w-full ">
              <input
                type="text"
                className="w-full border border-[#6b776d] bg-white pl-2 bgred-400 bg[--color-background] text-[#6b776d]  text[--color-text] p-1 outline-none rounded-l-md  border-r-0 max-[450px]:text-xs "
              />
            </div>
            <div className="flex h-full p-2 justify-center  items-center bgpink-600 text-[#6b776d] hover:text-white rounded-r-md cursor-pointer hover:bg-[#6b776d]   border border-[#6b776d] ">
              <FaSearch className="text-xl " />
            </div>
          </div>
        </div>

        <section className="flex h-[90%] flex-col w-full bgblue-300 justifycenter items-center p-4 ">
          <div className="flex flex-col bgred-200 w-[90%] p-4 rounded-3xl bg-[#f0f0ef] h-full">
            <div className="flex bggreen-200 gap4 text-[#69664c] bgred-300 text-xs sm:text-lg font-bold w-full">
              <div className="w-full w[100px] px-6 py-4 bgpurple-300 flex justify-center items-center text-center">
                ID
              </div>
              <div className="w-full w[150px] px-6 py-4 bgorange-300 flex justify-center items-center text-center">
                Package name
              </div>
              <div className="w-full w[170px] px-6 py-4 bgyellow-200 flex justify-center items-center text-center">
                Project Manager
              </div>
            </div>
            <div className="flex flex-col gap-8 w-full bgrose-400 p-2 overflow-y-auto .noScrollBar ">
              {projects.length === 0 ? (
                <p className="text-lg text-center text-black">
                  No projects found
                </p>
              ) : (
                projects.map((project, index) => (
                  <div
                    className={`min-h-[100px] max-h-[100px] flex ${
                      index % 2 === 0
                        ? `border-4 border-[#848d5a] text-black`
                        : "bg-[#848d5a] text-white"
                    } rounded-3xl  w-full relative`}
                    key={index}
                  >
                    <div className="bgred-300 absolute top-3 left-3">
                      <Tooltip
                        content="Visit project's page"
                        className="bg-[#6b776d] text-xs rounded-md"
                      >
                        <FaExternalLinkAlt
                          className={`text-lg  cursor-pointer ${
                            index % 2 === 0
                              ? "text-gray-500"
                              : "text-gray-200 p1"
                          }`}
                          onClick={() => handleProjectDevelopment(project._id)}
                        />
                      </Tooltip>
                    </div>
                    <div className="flex w-full">
                      <div className="w-full   flex justify-center items-center">
                        {project.name}
                      </div>
                      <div className="flex w-full py-1 overflow-y-auto noScrollBar max-h-[90px] w[150px]  flex-col justifycenter items-center gap1">
                        <p className="text-sm">
                          {project.description.name} {project.description.type}
                        </p>
                        <div className="flex max-sm:flex-col gap-1 text-sm">
                          {project.description.areas.map((area, index) => (
                            <p key={index}>{area}</p>
                          ))}
                        </div>
                        <div className="flex flex-col gap- text-xs text-center">
                          {project.description.extras[0]
                            .split(",")
                            .map((extra, index) => (
                              <p key={index}>{extra.trim()}</p>
                            ))}
                        </div>
                      </div>
                      <div className="flex w-full w[170px]  justify-center items-center">
                        {project.team.length > 0
                          ? "Assigned to: "
                          : "Not assigned yet"}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
