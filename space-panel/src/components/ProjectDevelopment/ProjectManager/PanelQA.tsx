"use client";

import React, { useState, useEffect } from "react";

import Swal from "sweetalert2";

import { apiService } from "@/services/apiServices";

import { Development, Project } from "@/utils/dataInterface";
import { validateTextWithNumbersSpaces } from "@/utils/validation";

interface PanelQAProps {
  role: string | undefined;
  project: Project | null;
  userId: string | undefined;
  development: Development | null;
}

const PanelQA: React.FC<PanelQAProps> = ({
  role,
  project,
  userId,
  development,
}) => {
  const [qaNote, setQaNote] = useState<string | null>(null);
  useEffect(() => {
    if (development && development.dataQa && development.dataQa.length > 0) {
      console.log("Qa note:", development.dataQa[0].description);
      setQaNote(
        development.dataQa[0].description
          ? development.dataQa[0].description
          : null
      );
    }
  }, [development]);
  const handleSaveQANote = async () => {
    if (qaNote && project) {
      const projectId: string = project._id;
      const noteToSave: Development = {
        dataQa: [
          {
            description: qaNote,
            userId: userId,
          },
        ],
      };
      console.log("Note to save:", noteToSave);
      if (validateTextWithNumbersSpaces(qaNote)) {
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
    <div>
      {(role === "QA" || role === "ADMIN") && (
        <div id="qa" className="bgpurple-500 py-8 flex flex-col ">
          <div className="flex flex-col bgred-600 w-[90%] bg-[#f3f3f3] rounded-[50px] p-6 place-self-center">
            <div className="flex justify-center items-center p-6 md:justify-start">
              <div className="flex border-l-8 border-[#68664d] py-2 px-4 ">
                <h1 className="text-4xl font-black text-[#68664d]">
                  Quality Assurance
                </h1>
              </div>
            </div>
            <div className="bgrose-300  place-self-center w-full p-4 border rounded-md border-[#d7d7d7] flex flex-col gap-4">
              {role === "QA" || role === "ADMIN" ? (
                <div className="flex flex-col gap-2">
                  <textarea
                    className="w-full bg-white text-black p-4"
                    placeholder="Add Quality Assurance notes here..."
                    name=""
                    id=""
                    value={qaNote ? qaNote : ""}
                    onChange={(e) => setQaNote(e.target.value)}
                  ></textarea>
                  <div className="place-self-end px-4 py-2 rounded-md bg-[#848d5a]">
                    <button onClick={handleSaveQANote}>Save QA Note</button>
                  </div>
                </div>
              ) : (
                <div className="bg-white border-black border p-4 rounded-lg min-h-[50px]"></div>
              )}
              {(role === "QA" || role === "ADMIN") && (
                <div className="flex max-w-[500px] gap-5">
                  <select
                    className="cursor-pointer bg-gray-600 px-4 py-2 rounded-md"
                    name=""
                    id=""
                  >
                    <option value="1">Submit Revision</option>
                    <option value="2">Submit Approval</option>
                  </select>
                  <button className="px-4 py-2 rounded-md bg-[#848d5a]">
                    Submit
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {(role === "PM" || role === "DS" || role === "ADMIN") && (
        <div id="qa" className="bgpurple-500 py-8 flex flex-col ">
          <div className="flex flex-col bgred-600 w-[90%] bg-[#f3f3f3] rounded-[50px] p-6 place-self-center">
            <div className="flex justify-center items-center p-6 md:justify-start">
              <div className="flex border-l-8 border-[#68664d] py-2 px-4 ">
                <h1 className="text-4xl font-black text-[#68664d]">
                  Quality Assurance Revisions
                </h1>
              </div>
            </div>
            <div className="bgrose-300  place-self-center w-full p-4 border rounded-md border-[#d7d7d7] flex flex-col gap-4">
              <div className="bg-white border-black border p-4 rounded-lg min-h-[50px] text-black">
                {qaNote ? qaNote : ""}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PanelQA;
