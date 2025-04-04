"use client";

import React, { useEffect, useState } from "react";

import {
  ApiResponse,
  Project,
  Development,
  UserInfoByRole,
} from "@/utils/dataInterface";

import { validateTextWithNumbersSpaces } from "@/utils/validation";

import { apiService } from "@/services/apiServices";

import Swal from "sweetalert2";

interface PanelPMProps {
  role: string | undefined;
  project: Project | null;
  userId: string | undefined;
  development: Development | null;
}

const PanelPM: React.FC<PanelPMProps> = ({
  role,
  project,
  userId,
  development,
}) => {
  const [designers, setDesigners] = useState<UserInfoByRole[] | null>(null);
  const [selectedDesigner, setSelectedDesigner] =
    useState<UserInfoByRole | null>(null);
  const [designerToSubmit, setDesignerToSubmit] =
    useState<UserInfoByRole | null>();

  const [isDesignerSelected, setIsDesignerSelected] = useState(false);

  const [pmNote, setPmNote] = useState<string | null>("");

  useEffect(() => {
    if (development && development.dataPm && development.dataPm.length > 0) {
      setPmNote(
        development.dataPm[0].description
          ? development.dataPm[0].description
          : null
      );
    }
  }, [development]);

  useEffect(() => {
    if (project && project.team.ds !== null) {
      console.log("Designer already exists in projecT: ", project.team.ds);
      setSelectedDesigner(project.team.ds);
      setIsDesignerSelected(true);
    }
  }, [project]);

  useEffect(() => {
    console.log("isDesignerSelected:", isDesignerSelected);
  }, [isDesignerSelected]);

  useEffect(() => {
    const fetchDesigners = async () => {
      try {
        const response: ApiResponse<UserInfoByRole[]> =
          await apiService.getUsersByRole("DS");
        console.log("Response users by role:", response);
        setDesigners(response.users ? response.users : []);
      } catch (error) {
        console.error("Error fetching designers:", error);
      }
    };

    fetchDesigners();
  }, []);

  useEffect(() => {
    if (development !== null) {
      console.log("project development: ", development);
    }
  }, [development]);

  const handleSelectDesigner = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedId = event.target.value;
    const designer = designers?.find((d) => d._id === selectedId);
    setDesignerToSubmit(designer || null);
    console.log("Designer to Submit:", designer);
  };

  const handleSubmitDesigner = async () => {
    if (designerToSubmit && project) {
      const projectId: string = project._id;
      const designerId: string = designerToSubmit._id;
      console.log("Project ID:", projectId);
      console.log("Selected Designer:", selectedDesigner);
      try {
        const response = await apiService.assignDesignerToProject(
          projectId,
          designerId
        );
        console.log("Response:", response);
        setSelectedDesigner(designerToSubmit);
        setIsDesignerSelected(true);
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

  const handleSavePMNote = async () => {
    if (pmNote && project) {
      const projectId: string = project._id;
      const noteToSave: Development = {
        dataPm: [
          {
            description: pmNote,
            userId: userId,
          },
        ],
      };
      console.log("Note to save:", noteToSave);
      if (validateTextWithNumbersSpaces(pmNote)) {
        try {
          const response = await apiService.updateDevelopmentByProjectId(
            projectId,
            noteToSave
          );
          if (response) {
            console.log("Response:", response);
            Swal.fire({
              icon: "success",
              title: "Note saved successfully",
              showConfirmButton: false,
              timer: 1500,
            });
          }
        } catch (error) {
          console.error("Error saving note:", error);
          Swal.fire({
            icon: "error",
            title: "Error saving note",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      } else {
        Swal.fire({
          icon: "error",
          title:
            "Please enter a note with valid characters, numbers, letters and only . is available as special character",
          showConfirmButton: true,
        });
      }
    }
  };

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
              {role === "PM" || role === "ADMIN" ? (
                <div className="flex flex-col gap-2">
                  <textarea
                    className="w-full bg-white text-black p-4"
                    placeholder="Add Project Manager notes here..."
                    name=""
                    id=""
                    value={pmNote ? pmNote : ""}
                    onChange={(e) => setPmNote(e.target.value)}
                  ></textarea>
                  <div className="flex justify-end">
                    <button
                      className="px-4 py-2 rounded-md bg-[#848d5a]"
                      onClick={handleSavePMNote}
                    >
                      Save Note
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white border-black border p-4 rounded-lg min-h-[50px]"></div>
              )}
              {(role === "PM" || role === "ADMIN") && (
                <div className="flex flex-col max-w-[500px] gap-5">
                  <div className="flex gap-2">
                    {!isDesignerSelected && (
                      <select
                        className={`cursor-pointer bg-gray-600 px-4 py-2 rounded-md flex place-self-start `}
                        onChange={handleSelectDesigner}
                        value={`${
                          designerToSubmit
                            ? designerToSubmit._id
                            : selectedDesigner
                            ? selectedDesigner._id
                            : ""
                        }`}
                      >
                        <option value="" disabled>
                          Selecciona un diseñador
                        </option>
                        {designers?.map((designer) => (
                          <option key={designer._id} value={designer._id}>
                            {designer.name} {designer.lastname}
                          </option>
                        ))}
                      </select>
                    )}
                    {isDesignerSelected === false && (
                      <button
                        className="px-4 py-2 rounded-md bg-[#848d5a]"
                        onClick={handleSubmitDesigner}
                      >
                        Assign Designer
                      </button>
                    )}
                  </div>
                  {isDesignerSelected && selectedDesigner !== null && (
                    <div className="text-black pl-4">
                      <h1 className="font-bold">Assigned Designer:</h1>
                      <div className="flex flex-col pl-2">
                        <p>
                          {selectedDesigner.name} {selectedDesigner.lastname}
                        </p>
                        <p>{selectedDesigner.email}</p>
                        <p>
                          {selectedDesigner.phone.areaCode}{" "}
                          {selectedDesigner.phone.number}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {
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
              <div className="bg-white border-black border p-4 rounded-lg min-h-[50px] text-black">
                {pmNote ? pmNote : ""}
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  );
};

export default PanelPM;
