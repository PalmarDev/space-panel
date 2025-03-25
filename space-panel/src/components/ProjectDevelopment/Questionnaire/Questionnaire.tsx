"use client";

import React, { useEffect, useState } from "react";

// import { questionnaire } from "../questionnaire";

import { question } from "@/utils/dataInterface";

import QuestionContent from "./QuestionContent";
// import { questionnaire } from "../questionnaire";

interface QuestionnaireProps {
  projectAreas: string[] | undefined;
  questionnaireData: question[] | null;
}
const Questionnaire: React.FC<QuestionnaireProps> = ({
  projectAreas,
  questionnaireData,
}) => {
  const [answersGeneral, setAnswersGeneral] = useState<question[]>([]);
  const [answersBackyard, setAnswersBackyard] = useState<question[]>([]);
  const [answersFrontyard, setAnswersFrontyard] = useState<question[]>([]);
  const [answersExtra, setAnswersExtra] = useState<question[]>([]);

  useEffect(() => {
    if (questionnaireData && questionnaireData.length > 0) {
      const generalQuestions: question[] = questionnaireData
        .filter((question) => question.question.category === "General")
        .map((question) => question.question);

      setAnswersGeneral(generalQuestions);

      const backyardQuestions: question[] = questionnaireData
        .filter((question) => question.question.category === "Backyard")
        .map((question) => question.question);

      setAnswersBackyard(backyardQuestions);

      const frontyardQuestions: question[] = questionnaireData
        .filter((question) => question.question.category === "Frontyard")
        .map((question) => question.question);

      setAnswersFrontyard(frontyardQuestions);

      const extraQuestions: question[] = questionnaireData
        .filter((question) => question.question.category === "Extra")
        .map((question) => question.question);

      setAnswersExtra(extraQuestions);
    }
  }, [questionnaireData]);

  useEffect(() => {
    console.log(
      "Project Development Componente: answersGeneral: ",
      answersGeneral
    );
  }, [answersGeneral]);
  useEffect(() => {
    console.log(
      "Project Development Componente: answersBackyard: ",
      answersBackyard
    );
  }, [answersBackyard]);
  useEffect(() => {
    console.log(
      "Project Development Componente: answersFrontyard: ",
      answersFrontyard
    );
  }, [answersFrontyard]);
  useEffect(() => {
    console.log("Project Development Componente: answersExtra: ", answersExtra);
  }, [answersExtra]);
  return (
    <div
      id="questionnaire"
      className="flex justify-center items-center py-8 text-black"
    >
      <div className="flex flex-col bg-[#f3f3f3] rounded-[60px] w-[90%] p-20">
        <div className="flex flex-col w-full bgyellow-300 gap-2">
          <div className="flex border-l-8 border-l-[#6d786f] py-2 pl-4">
            <h1 className="text-3xl font-bold text-[#6d786f]">Questionnaire</h1>
          </div>
          <div className="flex flex-col p-4 bgemerald-300">
            <div className="flex flex-col gap-8">
              {answersGeneral.length > 0 && (
                <div className="flex flex-col gap-4">
                  <h2 className="font-bold text-xl  text-[#6d786f]">
                    General Questions
                  </h2>
                  <div className="flex flex-col gap-1">
                    {answersGeneral.map((question, index) => (
                      <div className="flex flex-col gap-2" key={index}>
                        <QuestionContent question={question} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {projectAreas?.includes("Backyard") &&
                answersBackyard.length > 0 && (
                  <div className="flex flex-col gap-4">
                    <h2 className="font-bold text-xl  text-[#6d786f]">
                      Backyard Questions
                    </h2>
                    {answersBackyard.map((question, index) => (
                      <div className="flex flex-col gap-2" key={index}>
                        <QuestionContent question={question} />
                      </div>
                    ))}
                  </div>
                )}
              {projectAreas?.includes("Frontyard") &&
                answersFrontyard.length > 0 && (
                  <div className="flex flex-col gap-4">
                    <h2 className="font-bold text-xl  text-[#6d786f]">
                      Frontyard Questions
                    </h2>
                    {answersFrontyard.map((question, index) => (
                      <div className="flex flex-col gap-2" key={index}>
                        <QuestionContent question={question} />
                      </div>
                    ))}
                  </div>
                )}
              {answersExtra.length > 0 && (
                <div className="flex flex-col gap-4">
                  <h2 className="font-bold text-xl  text-[#6d786f]">
                    Extra Questions
                  </h2>
                  {answersExtra.map((question, index) => (
                    <div className="flex flex-col gap-2" key={index}>
                      <QuestionContent question={question} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Questionnaire;
