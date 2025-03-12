// const ProjectDevelopment: React.FC = () => {
//   return <></>;
// };

// export default ProjectDevelopment;

"use client";

import React, { useEffect, useState } from "react";

import Section from "./Section";

import { question, Project } from "@/utils/dataInterface";

import ChatModal from "@/components/ChatModal";

import { apiService } from "@/services/apiServices";

const ProjectDevelopment: React.FC = () => {
  const projectId = "67c2137309cf61ba6d8d3137";
  const [questionnaireId, setQuestionnaireId] = useState<string>("");

  const [projectData, setProjectData] = useState<Project | null>(null);

  const [questionnaireData, setQuestionnaireData] = useState<question[] | null>(
    null
  );

  useEffect(() => {
    setQuestionnaireId(projectData?.questionnaire._id || "");
    // console.log(
    //   "1. projectData questionnaire: ",
    //   projectData?.questionnaire._id
    // );
  }, [projectData]);

  useEffect(() => {
    console.log("getProjectById: ");
    const fetchProject = async () => {
      try {
        const response = await apiService.getProjectById(projectId);
        console.log("response de getProjectById: ", response);
        if (response) {
          setProjectData(response);
        }
      } catch (error) {
        console.error("Error al obtener los datos del questionnaire:", error);
      }
    };

    fetchProject();
  }, [projectId]);

  const fetchQuestionnaireData = async () => {
    if (questionnaireId) {
      try {
        const response = await apiService.getQuestionnaireById(questionnaireId);
        console.log("response de getQuestionnaireById: ", response);
        if (response) {
          setQuestionnaireData(response.questionnaire.questions);
        }
      } catch (error) {
        console.error("Error al obtener los datos del questionnaire:", error);
      }
    }
  };

  useEffect(() => {
    fetchQuestionnaireData();
  }, [questionnaireId]);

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
    console.log("answersGeneral: ", answersGeneral);
  }, [answersGeneral]);
  useEffect(() => {
    console.log("answersBackyard: ", answersBackyard);
  }, [answersBackyard]);
  useEffect(() => {
    console.log("answersFrontyard: ", answersFrontyard);
  }, [answersFrontyard]);
  useEffect(() => {
    console.log("answersExtra: ", answersExtra);
  }, [answersExtra]);

  return (
    <main className="flex flex-col w-full bggreen-400 relative h-full">
      <Section answersGeneral={answersGeneral} />
      <div className="fixed bottom-2 right-4">
        <ChatModal />
      </div>
    </main>
  );
};

export default ProjectDevelopment;
