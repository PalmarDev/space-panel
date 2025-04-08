"use client";

import React, { useEffect, useState } from "react";

import Questionnaire from "./Questionnaire/Questionnaire";
import PhotoGallery from "./PhotoGallery/PhotoGallery";
import ProjectManager from "./ProjectManager/ProjectManager";

import { FaCircleUser } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { ImSkype } from "react-icons/im";
import { FaLocationDot } from "react-icons/fa6";

import {
  question,
  Project,
  FilteredCustomerInfo,
  File,
} from "@/utils/dataInterface";

interface SectionProps {
  questionnaireData: question[] | null;
  project: Project | null;
  customer: FilteredCustomerInfo | null;
  files: File[] | null;
  role: string | undefined;
  userId: string | undefined;
}

const Section: React.FC<SectionProps> = ({
  questionnaireData,
  project,
  customer,
  files,
  role,
  userId,
}) => {
  const [customerFiles, setCustomerFiles] = useState({
    rawArea: [] as File[],
    sketches: [] as File[],
    extras: [] as File[],
  });

  const [designerFiles, setDesignerFiles] = useState<File[] | null>(null);

  useEffect(() => {
    if (files) {
      const rawArea = files.filter((file) => file.category === "rawArea");
      const sketches = files.filter((file) => file.category === "sketches");
      const extras = files.filter((file) => file.category === "extras");
      setCustomerFiles({ rawArea, sketches, extras });
      const dsFiles = files?.filter((file) => file.category === "dataDs");
      setDesignerFiles(dsFiles);
    }
  }, [files]);

  useEffect(() => {
    const hasAnyFile =
      customerFiles.rawArea.length > 0 ||
      customerFiles.sketches.length > 0 ||
      customerFiles.extras.length > 0;

    if (hasAnyFile) {
      // Selecciona el primer archivo encontrado como imagen seleccionada
      const firstAvailableFile =
        customerFiles.rawArea[0] ||
        customerFiles.sketches[0] ||
        customerFiles.extras[0];

      setSelectedPicture(firstAvailableFile);
    }
  }, [customerFiles]);

  const [selectedPicture, setSelectedPicture] = useState<File | null>(null);

  return (
    <section id="developmentContainer" className="bgblue-300 ">
      <div id="customer" className="flex flex-col bgred-200 w-full">
        <div className="flex flex-col w-full bgred-300">
          <div
            id="projectInfo"
            className="bg[#f2f2f1] h-[150px] gap-1 flex flex-col justify-center items-center"
          >
            <h1 className="text-black font-bold md:text-3xl">
              Project {project?.name}
            </h1>
            <p className="text-[#868370] w-[60%] max-w-[500px] md:text-lg bgorange-300 text-center">
              Project {project?.name} -{" "}
              <span className="font-bold">{project?.description.type}:</span>{" "}
              {project?.description.areas.map(
                (area, index) =>
                  `${area}${
                    index < project.description.areas.length - 1 ? ", " : ". "
                  }`
              )}
              {project?.description.extras.map(
                (extra, index) =>
                  `${extra}${
                    index < project.description.extras.length - 1 ? ", " : "."
                  } `
              )}
            </p>
          </div>
          <div
            id="customerInfo"
            className="bgpurple-400 w-[90%] place-self-center justify-center items-center flex flex-col py-8"
          >
            <div className="flex flex-col w-full justify-center items-center">
              <div id="title" className="flex w-full bgrose-400 px-4 py-4">
                <h1 className="text-2xl sm:text-4xl py-2 font-bold border-l-8 border-[#68664d] text-[#68664d] pl-4">
                  Customer Information
                </h1>
              </div>
              <div
                id="details"
                className="flex bgblue-600 w-full flex-col p-8 text-black"
              >
                <p className="flex items-center gap-2">
                  <FaCircleUser className="text-base" />
                  {customer?.name} {customer?.lastname}
                </p>
                <p className="flex items-center gap-2">
                  <MdEmail className="text-base" />
                  {customer?.email}
                </p>
                <p className="flex items-center gap-2">
                  <FaPhoneAlt className="text-base" />
                  {customer?.phone.areaCode} {customer?.phone.number}
                </p>
                <p className="flex items-center gap-2">
                  <ImSkype className="text-base" />
                  {customer?.skype}
                </p>
                <p className="flex items-center gap-2">
                  <FaLocationDot className="text-base" />
                  Uniontown, OH 44685
                </p>
              </div>
              <div className="w-full">
                <PhotoGallery
                  selectedPicture={selectedPicture}
                  setSelectedPicture={setSelectedPicture}
                  customerFiles={customerFiles}
                />
              </div>
            </div>
          </div>
        </div>
        <div className=" w-full bgred-300">
          <Questionnaire
            questionnaireData={questionnaireData}
            projectAreas={project?.description.areas}
          />
        </div>
        <div className="bgrose-400 w-full flex ">
          <ProjectManager
            role={role}
            project={project}
            userId={userId}
            designerFiles={designerFiles}
            setDesignerFiles={setDesignerFiles}
          />
        </div>
      </div>
    </section>
  );
};

export default Section;
