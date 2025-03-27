"use client";

import React from "react";

import { Image } from "@heroui/image";

interface ProjectManagerProps {
  role: string;
}
const ProjectManager: React.FC<ProjectManagerProps> = ({ role }) => {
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
                <textarea
                  className="w-full bg-white text-black p-4"
                  placeholder="Add Project Manager notes here..."
                  name=""
                  id=""
                ></textarea>
              ) : (
                <div className="bg-white border-black border p-4 rounded-lg min-h-[50px]"></div>
              )}
              {role === "PM" && (
                <div className="flex max-w-[500px] gap-5">
                  <select
                    className="cursor-pointer bg-gray-600 px-4 py-2 rounded-md"
                    name=""
                    id=""
                  >
                    <option value="1">Designer 1</option>
                    <option value="2">Designer 2</option>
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
                    {role === "DS" && (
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
                        />
                      </div>
                    )}
                  </div>
                  <div className="flex max-sm:w-[60%] sm:w-[80%]  bgred-300  sm:gap-6 justify-center items-center p-2">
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
                  </div>
                </div>
              </div>
              {role === "DS" ? (
                <textarea
                  className="w-full bg-white text-black p-4"
                  placeholder="Add Designer notes here..."
                  name=""
                  id=""
                ></textarea>
              ) : (
                <div className="bg-white border-black border p-4 rounded-lg min-h-[50px]"></div>
              )}
              <div className="flex max-w-[500px] gap-5">
                {role === "DS" && (
                  <button className="px-4 py-2 rounded-md bg-[#848d5a]">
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
                  </div>
                </div>
              </div>

              <div className="bg-white border-black border p-4 rounded-lg min-h-[50px]"></div>
            </div>
          </div>
        </div>
      )}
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
              {role === "QA" ? (
                <textarea
                  className="w-full bg-white text-black p-4"
                  placeholder="Add Quality Assurance notes here..."
                  name=""
                  id=""
                ></textarea>
              ) : (
                <div className="bg-white border-black border p-4 rounded-lg min-h-[50px]"></div>
              )}
              {role === "QA" && (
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
              <div className="bg-white border-black border p-4 rounded-lg min-h-[50px]"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectManager;
