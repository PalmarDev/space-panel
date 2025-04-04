"use client";

import React, { useEffect, useState } from "react";
import { MdOutlineMoreHoriz } from "react-icons/md";

import { File } from "@/utils/dataInterface";

interface PhotoGalleryProps {
  selectedPicture: File | null;
  setSelectedPicture: React.Dispatch<React.SetStateAction<File | null>>;
  customerFiles: {
    rawArea: File[];
    sketches: File[];
    extras: File[];
  };
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  selectedPicture,
  setSelectedPicture,
  customerFiles,
}) => {
  useEffect(() => {
    console.log("archivos de Cliente:", customerFiles);
  }, [customerFiles]);
  return (
    <div id="media" className="bg-[#858e5b] rounded-lg w-full p-4">
      <div className="flex flex-col p-2 text-white">
        <div className="flex flex-col text-sm p-2">
          <p className="font-bold">
            Category:{" "}
            <span className="font-normal">
              {selectedPicture?.category || "Selected Picture Category"}
            </span>
          </p>
          <p className="font-bold">
            Name:{" "}
            <span className="font-normal">
              {selectedPicture?.filename || "Selected Picture Name"}
            </span>
          </p>
        </div>
      </div>
      {!customerFiles ? (
        <div className="border-1 border-[#d7d7d7] flex gap-2 p-6 max-sm:flex-col max-sm:h-[350px] h-[300px]">
          <div className=" w-full bg-[#d7d7d7] max-sm:h-full "></div>
          <div className="flex max-sm:flex-row flex-col gap-2 bgpurple-800 justify-between">
            <div className="w-[80px] h-[80px]  bg-[#d7d7d7]"></div>
            <div className="w-[80px] h-[80px]  bg-[#d7d7d7]"></div>
            <div className="w-[80px] h-[80px]  bg-[#d7d7d7]"></div>
          </div>
        </div>
      ) : (
        <div className="flex bgpurple-400 flex-col w-full h-[900px]  rounded-t-lg rounded-b-lg">
          <div className=" bg-[#d7d7d7] h-[70%] rounded-lg">
            {selectedPicture ? (
              <div
                className="w-full h-full bg-cover bg-center bg-no-repeat rounded-lg"
                style={{
                  backgroundImage: `url(http://localhost:4000${selectedPicture.path})`,
                }}
              ></div>
            ) : (
              <div className="w-full h-full bg-[#d7d7d7]"></div>
            )}
          </div>
          <div className="flex justify-between h-[30%] bgblue-400 rounded-b-lg text-white p-2">
            <div className="flex flex-col w-[30%] h-full bgrose-500 p-2  rounded-md">
              <div className="flex">Raw Area:</div>
              <div className="flex w-full h-full bggreen-300  border-2 border-[#6b776d] rounded-lg">
                {customerFiles.rawArea.length > 0 ? (
                  <div
                    className="flex h-full w-full bg-cover bg-no-repeat bg-center rounded-lg"
                    style={{
                      backgroundImage: `url(http://localhost:4000${customerFiles.rawArea[0].path})`,
                    }}
                  ></div>
                ) : (
                  <div className="w-full h-full bg-[#d7d7d7]"></div>
                )}
              </div>
              <div className="place-self-start cursor-pointer">
                <MdOutlineMoreHoriz />
              </div>
            </div>
            <div className="flex flex-col w-[30%] h-full bgrose-500 p-2  rounded-md">
              <div className="flex">Sketches:</div>
              <div className="flex w-full h-full bggreen-300  border-2 border-[#6b776d] rounded-lg">
                {customerFiles.sketches.length > 0 ? (
                  <div
                    className="flex h-full w-full bg-cover bg-no-repeat bg-center rounded-lg"
                    style={{
                      backgroundImage: `url(http://localhost:4000${customerFiles.sketches[0].path})`,
                    }}
                  ></div>
                ) : (
                  <div className="w-full h-full bg-[#d7d7d7]"></div>
                )}
              </div>
              <div className="place-self-start cursor-pointer">
                <MdOutlineMoreHoriz />
              </div>
            </div>
            <div className="flex flex-col w-[30%] h-full bgrose-500 p-2  rounded-md">
              <div className="flex">Extras:</div>
              <div className="flex w-full h-full bggreen-300  border-2 border-[#6b776d] rounded-lg">
                {customerFiles.extras.length > 0 ? (
                  <div
                    className="flex h-full w-full bg-cover bg-no-repeat bg-center rounded-lg"
                    style={{
                      backgroundImage: `url(http://localhost:4000${customerFiles.extras[0].path})`,
                    }}
                  ></div>
                ) : (
                  <div className="w-full h-full bg-[#d7d7d7]"></div>
                )}
              </div>
              <div className="place-self-start cursor-pointer">
                <MdOutlineMoreHoriz />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoGallery;
