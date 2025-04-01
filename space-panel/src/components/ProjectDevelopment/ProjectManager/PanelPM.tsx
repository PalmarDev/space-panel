"use client";

import React, { useEffect, useState } from "react";

import { Project } from "@/utils/dataInterface";

import { apiService } from "@/services/apiServices";

import Swal from "sweetalert2";

interface PanelPMProps {
  role: string;
  project: Project | null;
}

type Designer = {
  name: string;
  lastname: string;
  email: string;
  _id: string;
  phone: {
    areaCode: string;
    number: string;
  };
};

const PanelPM: React.FC<PanelPMProps> = ({ role, project }) => {
  const [designers, setDesigners] = useState<Designer[]>([]);
  const [selectedDesigner, setSelectedDesigner] = useState<Designer | null>(
    null
  );

  const [isDesignerSelected, setIsDesignerSelected] = useState(false);

  useEffect(() => {
    if (project && project.team.ds !== null) {
      console.log("Designer already exists in projecT: ", project.team.ds);
      // setSelectedDesigner(project.team.ds);
      setIsDesignerSelected(true);
    }
  }, [project]);

  useEffect(() => {
    const fetchDesigners = async () => {
      try {
        const response = await apiService.getUsersByRole("DS");
        console.log("Response users by role:", response);
        setDesigners(response.users);
      } catch (error) {
        console.error("Error fetching designers:", error);
      }
    };

    fetchDesigners();
  }, []);

  const handleSelectDesigner = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedId = event.target.value;
    const designer = designers.find((d) => d._id === selectedId);
    setSelectedDesigner(designer || null);
    console.log("Final Selected Designer:", designer);
  };

  const handleSubmitDesigner = async () => {
    if (selectedDesigner && projectId) {
      console.log("Project ID:", projectId);
      console.log("Selected Designer:", selectedDesigner);
      try {
        const response = await apiService.assignDesignerToProject(
          projectId,
          selectedDesigner._id
        );
        console.log("Response:", response);
        Swal.fire({
          icon: "success",
          title: "Designer assigned successfully",
          showConfirmButton: false,
          timer: 1500,
        });
      } catch (error) {
        console.error("Error assigning designer:", error);
        Swal.fire({
          icon: "error",
          title: "Error assigning designer",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } else {
      Swal.fire({
        icon: "error",
        title: "Please select a designer",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  const handleSavePMNote = async () => {};

  return (
    <div className="flex flex-col w-full">
      {(role === "PM" || role === "ADMIN") && (
        <div id="pm" className="bgpurple-500 py-8 flex flex-col ">
          <div className="flex flex-col bgred-600 w-[90%] bg-[#f3f3f3] rounded-[50px] p-6 place-self-center">
            <div className="flex justify-center items-center p-6 md:justify-start">
              <div className="flex border-l-8 border-[#68664d] py-2 px-4  ">
                <h1 className="text-4xl font-black text-[#68664d]">
                  Project Manager
                </h1>
              </div>
            </div>
            <div className="bgrose-300  place-self-center w-full p-4 border rounded-md border-[#d7d7d7] flex flex-col gap-4">
              {role === "PM" ? (
                <div className="flex flex-col gap-2">
                  <textarea
                    className="w-full bg-white text-black p-4"
                    placeholder="Add Project Manager notes here..."
                    name=""
                    id=""
                  ></textarea>
                  <div className="flex justify-end">
                    <button className="px-4 py-2 rounded-md bg-[#848d5a]">
                      Save Note
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white border-black border p-4 rounded-lg min-h-[50px]"></div>
              )}
              {role === "PM" && (
                <div className="flex max-w-[500px] gap-5">
                  <select
                    className="cursor-pointer bg-gray-600 px-4 py-2 rounded-md"
                    onChange={handleSelectDesigner}
                    value={selectedDesigner?._id}
                  >
                    <option value="" disabled>
                      Selecciona un diseñador
                    </option>
                    {designers.map((designer) => (
                      <option key={designer._id} value={designer._id}>
                        {designer.name} {designer.lastname}
                      </option>
                    ))}
                  </select>
                  {!isDesignerSelected && (
                    <button
                      className="px-4 py-2 rounded-md bg-[#848d5a]"
                      onClick={handleSubmitDesigner}
                    >
                      Assign Designer
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {(role === "DS" || role === "QA" || role === "ADMIN") && (
        <div id="pm2" className="bgpurple-500 py-8 flex flex-col ">
          <div className="flex flex-col bgred-600 w-[90%] bg-[#f3f3f3] rounded-[50px] p-6 place-self-center">
            <div className="flex justify-center items-center p-6 md:justify-start">
              <div className="flex border-l-8 border-[#68664d] py-2 px-4  ">
                <h1 className="text-4xl font-black text-[#68664d]">
                  Project Manager Notes
                </h1>
              </div>
            </div>
            <div className="bgrose-300  place-self-center w-full p-4 border rounded-md border-[#d7d7d7] flex flex-col gap-4">
              <div className="bg-white border-black border p-4 rounded-lg min-h-[50px]"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PanelPM;
