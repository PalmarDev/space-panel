"use client";

import React, { useEffect, useState } from "react";

import { question } from "@/utils/dataInterface";
import { div } from "framer-motion/client";

interface QuestionContentProps {
  question: question;
}

const QuestionContent: React.FC<QuestionContentProps> = ({ question }) => {
  useEffect(() => {
    console.log("question en QuestionContent: ", question);
  }, [question]);
  return (
    <div className="flex flex-col">
      <div className="flex gap-1">
        <h1 className="font-bold">{question.quest}: </h1>
        {question.type === "Yes or No Question" && (
          <div>
            <p>{question.notes[0].note}</p>
          </div>
        )}
        {question.type === "Yes or No With Note Question" && (
          <div className="flex flex-col gap-1 text-nowrap">
            <p>{question.notes[0].note}</p>
          </div>
        )}
        {(question.type === "Water Feature Question" ||
          question.type === "Fire Feature Question") && (
          <div className="flex flex-col gap-1 text-nowrap">
            <p>{question.notes[0].note}</p>
          </div>
        )}
      </div>
      {question.type === "Styles General Question" && (
        <div>
          <p>
            {question.selecteds.map(
              (selected, index) =>
                `${selected.selected}${
                  index < question.selecteds.length - 1 ? ", " : "."
                }`
            )}
          </p>
          <div className="bg-white rounded-2xl border border-black text-black p-2 w-full">
            <p>{question.notes[0].note}</p>
          </div>
        </div>
      )}
      {question.type === "Yes or No With Note Question" && (
        <div className="mt-2 bg-white rounded-2xl border border-black text-black p-2 w-full">
          <p>{question.notes[1].note}</p>
        </div>
      )}
      {question.type === "How Many Plants Question" && (
        <div className="mt-2 bg-white rounded-2xl border border-black text-black p-2 w-full">
          <p>{question.selecteds[0].selected}</p>
        </div>
      )}
      {question.type === "Things to Keep or Remove Question" && (
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="pl-2">Things to Keep:</h3>
            <div className=" bg-white rounded-2xl border border-black text-black p-2 w-full">
              <p>{question.notes[0].note}</p>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="pl-2">Things to Remove:</h3>
            <div className=" bg-white rounded-2xl border border-black text-black p-2 w-full">
              <p>{question.notes[1].note}</p>
            </div>
          </div>
        </div>
      )}
      {question.type === "Water Feature Question" && (
        <div className="flex flex-col gap-1">
          <div className="flex flex-col gap-1 pl-2">
            <h3 className="font-semibold">Selected Water Features:</h3>
            <div className="flex pl-2 gap-2">
              {question.selecteds.map((selected, index) => (
                <p key={index}>
                  {index + 1}. {selected.selected}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
      {question.type === "Fire Feature Question" && (
        <div className="flex flex-col gap-1">
          <div className="flex flex-col gap-1 pl-2">
            <h3 className="font-semibold">Selected Fire Features:</h3>
            <div className="flex pl-2 gap-2">
              {question.selecteds.map((selected, index) => (
                <p key={index}>
                  {index + 1}. {selected.selected}
                </p>
              ))}
            </div>
          </div>
          <div className="flex gap-1">
            <h3 className="font-semibold">For How Many People:</h3>
            <p>{question.people}</p>
          </div>
        </div>
      )}

      {(question.type === "Water Feature Question" ||
        question.type === "Fire Feature Question") && (
        <div className="mt-2 bg-white rounded-2xl border border-black text-black p-2 w-full">
          <p>{question.notes[1].note}</p>
        </div>
      )}
      {question.type === "Note Question" && (
        <div className="mt-2 bg-white rounded-2xl border border-black text-black p-2 w-full">
          <p>{question.notes[0].note}</p>
        </div>
      )}
    </div>
  );
};

export default QuestionContent;
