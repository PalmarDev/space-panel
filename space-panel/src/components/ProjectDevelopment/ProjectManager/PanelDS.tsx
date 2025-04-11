"use client";

import React, { useState, useEffect, use } from "react";

import { Image } from "@heroui/image";

import { Development, Project, File } from "@/utils/dataInterface";

import { validateTextWithNumbersSpaces } from "@/utils/validation";

import { apiService } from "@/services/apiServices";

import Swal from "sweetalert2";

interface PanelDSProps {
  role: string | undefined;
  project: Project | null;
  userId: string | undefined;
  development: Development | null;
  designerFiles: File[] | null;
  setDesignerFiles: React.Dispatch<React.SetStateAction<File[] | null>>;
}

const BACK_URL = process.env.NEXT_PUBLIC_BACKEND_URL?.replace("/space", "");

const PanelDS: React.FC<PanelDSProps> = ({
  role,
  project,
  userId,
  development,
  designerFiles,
  setDesignerFiles,
}) => {
  useEffect(() => {
    console.log("archivos de diseñador:", designerFiles);
  }, [designerFiles]);
  const [dsNote, setDsNote] = useState<string | null>(null);
  const [developmentId, setDevelopmentId] = useState<string | null>(null);
  useEffect(() => {
    if (development) {
      console.log("development: ", development);
      setDevelopmentId(development._id ? development._id : null);
    }
  }, [development]);
  useEffect(() => {
    if (development && development.dataDs && development.dataDs.length > 0) {
      setDsNote(
        development.dataDs[0].description
          ? development.dataDs[0].description
          : null
      );
    }
  }, [development]);
  const handleSaveDSNote = async () => {
    if (dsNote && project) {
      const projectId: string = project._id;
      const noteToSave: Development = {
        dataDs: [
          {
            description: dsNote,
            userId: userId,
          },
        ],
      };
      if (validateTextWithNumbersSpaces(dsNote)) {
        try {
          const response = await apiService.updateDevelopmentByProjectId(
            projectId,
            noteToSave
          );
          if (response) {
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
            "Please enter a note with valid characters, numbers, letters and only. is available as special character",
          showConfirmButton: true,
        });
      }
    }
  };

  const [images1, setImages1] = useState<{ file: File; url: string }[]>([]);

  const handleFilesChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    console.log("files del input designer: ", files);

    const existingNames = designerFiles?.map((file) => file.originalname) || [];

    const newImages = Array.from(files)
      .filter((file) => !existingNames.includes(file.name)) // Excluir archivos con nombres ya existentes
      .map((file) => ({
        file, // Guarda el archivo original
        url: URL.createObjectURL(file), // Genera la URL temporal para previsualización
      }));

    console.log("newImages:", newImages);

    setImages1(newImages);
  };

  useEffect(() => {
    console.log("images1: ", images1);
  }, [images1]);

  const handleSubmitFiles = async () => {
    console.log("files to submit in upload: ", images1);
    if (images1 && images1.length > 0) {
      const formDataRaw = new FormData();
      formDataRaw.append("field", "dataDs");
      formDataRaw.append("category", "dataDs");
      formDataRaw.append("userId", `${userId}`);
      for (const { file } of images1) {
        formDataRaw.append("files", file);
      }

      console.log("Designer data To Submit:");
      for (const pair of formDataRaw.entries()) {
        console.log(pair[0], pair[1]); // Muestra cada clave y su valor
      }

      console.log("development id to upload: ", developmentId);

      try {
        const response = await apiService.uploadFiles(
          formDataRaw,
          developmentId!
        );
        if (response) {
          console.log("Designer files uploaded successfully:", response);
          // setDesignerFiles(response.data.files);
          // Swal.fire({
          //   icon: "success",
          //   title: "Files uploaded successfully",
          //   showConfirmButton: false,
          //   timer: 1500,
          // });
        }
      } catch (error) {
        console.error("Error uploading files:", error);
        Swal.fire({
          icon: "error",
          title: "Error uploading files",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } else {
      Swal.fire({
        icon: "error",
        title: "No images selected for upload",
        showConfirmButton: false,
        timer: 1500,
      });
      return;
    }
  };

  return (
    <div>
      {(role === "DS" || role === "ADMIN") && (
        <div id="ds" className="bgpurple-500 py-8 flex flex-col ">
          <div className="flex flex-col bgred-600 w-[90%] bg-[#f3f3f3] rounded-[50px] p-6 place-self-center">
            <div className="flex justify-center items-center p-6 md:justify-start">
              <div className="flex border-l-8 border-[#68664d] py-2 px-4  ">
                <h1 className="text-4xl font-black text-[#68664d]">Designer</h1>
              </div>
            </div>
            <div className="bgrose-300  place-self-center w-full p-4 border rounded-md border-[#d7d7d7] gap-8 flex flex-col">
              <div
                id="f1"
                className="flex flex-col bgred-300 rounded-t-[28px] border-2 border-[#e6e7eb] justify-center items-center"
              >
                <div className="flex bg-[#6c786e] relative pt-4 pl-8 pb-6 text-xl  rounded-t-3xl w-full">
                  <div className="w-full bggreen-300 p-2 flex">
                    <h1 className="bgred-200 font-light">
                      Please upload your files here
                    </h1>
                  </div>
                </div>
                <div className="flex w-full justify-center items-center h-[250px]">
                  <div className="flex max-sm:w-[40%]  sm:w-[20%] bgblue-300  justify-center items-center">
                    {(role === "DS" || role === "ADMIN") && (
                      <div className="flex">
                        <label
                          htmlFor="files1"
                          className="flex bg-[#6c786e] p-3 rounded-full cursor-pointer"
                        >
                          <Image
                            className="w-[40px] aspect-square object-contain"
                            src="https://github.com/BPM94/SCCTMD/raw/main/questionnaire/elementos-13.png"
                            alt=""
                          />
                        </label>
                        <input
                          id="files1"
                          name="files1"
                          className="hidden"
                          type="file"
                          multiple
                          onChange={handleFilesChange}
                        />
                      </div>
                    )}
                  </div>
                  <div
                    className={`flex max-sm:w-[60%] sm:w-[80%] bgred-300 gap-6 items-center p-2 overflow-x-auto whitespace-nowrap flex-nowrap`}
                  >
                    {designerFiles && designerFiles.length > 0 ? (
                      designerFiles?.map((image, index) => (
                        <div key={index} className="flex gap-4">
                          <Image
                            src={`${BACK_URL}${image.path}`}
                            alt={`Image ${index}`}
                            className="roundednone shadow-black shadow-sm min-w-[150px] max-w-[150px] aspect-square object-cover"
                          />
                        </div>
                      ))
                    ) : (
                      // Placeholder si no hay imágenes subidas
                      <>
                        <Image
                          className="h-full   rounded-none "
                          src="https://github.com/BPM94/SCCTMD/raw/main/questionnaire/elementos-12.png"
                          alt=""
                        />
                        <Image
                          className="h-full   rounded-none max-sm:hidden"
                          src="https://github.com/BPM94/SCCTMD/raw/main/questionnaire/elementos-12.png"
                          alt=""
                        />
                        <Image
                          className="h-full   rounded-none max-md:hidden"
                          src="https://github.com/BPM94/SCCTMD/raw/main/questionnaire/elementos-12.png"
                          alt=""
                        />
                        <Image
                          className="h-full   rounded-none max-lg:hidden"
                          src="https://github.com/BPM94/SCCTMD/raw/main/questionnaire/elementos-12.png"
                          alt=""
                        />
                        <Image
                          className="h-full  rounded-none max-xl:hidden"
                          src="https://github.com/BPM94/SCCTMD/raw/main/questionnaire/elementos-12.png"
                          alt=""
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>
              {role === "DS" || role === "ADMIN" ? (
                <div className="flex flex-col gap-2">
                  <textarea
                    className="w-full bg-white text-black p-4"
                    placeholder="Add Designer notes here..."
                    name=""
                    id=""
                    value={dsNote ? dsNote : ""}
                    onChange={(e) => setDsNote(e.target.value)}
                  ></textarea>
                  <div className="place-self-end">
                    <button
                      className="px-4 py-2 rounded-md bg-[#848d5a]"
                      onClick={handleSaveDSNote}
                    >
                      Save Note
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white border-black border p-4 rounded-lg min-h-[50px]"></div>
              )}
              <div className="flex max-w-[500px] gap-5">
                {(role === "DS" || role === "ADMIN") && (
                  <button
                    className="px-4 py-2 rounded-md bg-[#848d5a]"
                    onClick={handleSubmitFiles}
                  >
                    Submit
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      {(role === "PM" || role === "QA" || role === "ADMIN") && (
        <div id="ds2" className="bgpurple-500 py-8 flex flex-col ">
          <div className="flex flex-col bgred-600 w-[90%] bg-[#f3f3f3] rounded-[50px] p-6 place-self-center">
            <div className="flex justify-center items-center p-6 md:justify-start">
              <div className="flex border-l-8 border-[#68664d] py-2 px-4  ">
                <h1 className="text-4xl font-black text-[#68664d]">
                  Designer Updates
                </h1>
              </div>
            </div>
            <div className="bgrose-300  place-self-center w-full p-4 border rounded-md border-[#d7d7d7] gap-8 flex flex-col">
              <div
                id="f1-2"
                className="flex flex-col bgred-300 rounded-t-[28px] border-2 border-[#e6e7eb] justify-center items-center"
              >
                <div className="flex bg-[#6c786e] relative pt-4 pl-8 pb-6 text-xl  rounded-t-3xl w-full">
                  <div className="w-full bggreen-300 p-2 flex">
                    <h1 className="bgred-200 font-light">
                      Designer uploaded files and notes
                    </h1>
                  </div>
                </div>
                <div className="flex w-full justify-center items-center h-[250px]">
                  <div className="flex max-sm:w-[40%]  sm:w-[20%] bgblue-300  justify-center items-center"></div>
                  <div className="flex max-sm:w-[60%] sm:w-[80%]  bgred-300  sm:gap-6 justify-center items-center p-2">
                    {designerFiles && designerFiles.length > 0 ? (
                      designerFiles?.map((image, index) => (
                        <div key={index} className="flex gap-4">
                          <Image
                            src={`${BACK_URL}${image.path}`}
                            alt={`Image ${index}`}
                            className="roundednone shadow-black shadow-sm min-w-[150px] max-w-[150px] aspect-square object-cover"
                          />
                        </div>
                      ))
                    ) : (
                      // Placeholder si no hay imágenes subidas
                      <>
                        <Image
                          className="h-full   rounded-none "
                          src="https://github.com/BPM94/SCCTMD/raw/main/questionnaire/elementos-12.png"
                          alt=""
                        />
                        <Image
                          className="h-full   rounded-none max-sm:hidden"
                          src="https://github.com/BPM94/SCCTMD/raw/main/questionnaire/elementos-12.png"
                          alt=""
                        />
                        <Image
                          className="h-full   rounded-none max-md:hidden"
                          src="https://github.com/BPM94/SCCTMD/raw/main/questionnaire/elementos-12.png"
                          alt=""
                        />
                        <Image
                          className="h-full   rounded-none max-lg:hidden"
                          src="https://github.com/BPM94/SCCTMD/raw/main/questionnaire/elementos-12.png"
                          alt=""
                        />
                        <Image
                          className="h-full  rounded-none max-xl:hidden"
                          src="https://github.com/BPM94/SCCTMD/raw/main/questionnaire/elementos-12.png"
                          alt=""
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-white border-black border p-4 rounded-lg min-h-[50px] text-black">
                {dsNote ? dsNote : ""}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PanelDS;
