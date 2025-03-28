"use client";

import React from "react";

interface PanelQAProps {
  role: string;
}

const PanelQA: React.FC<PanelQAProps> = ({ role }) => {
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

export default PanelQA;
