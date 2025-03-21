// const ProjectDevelopment: React.FC = () => {
//   return <></>;
// };

// export default ProjectDevelopment;

"use client";

import React, { useEffect, useState } from "react";
import { useGeolocation } from "@/context/GeolocationContext";

import { useSearchParams } from "next/navigation";

import NavbarWorker from "../NavbarWorker";

import Section from "./Section";

import {
  ApiResponse,
  User,
  question,
  Project,
  Customer,
  FilteredCustomerInfo,
  File,
} from "@/utils/dataInterface";

import ChatModal from "@/components/ChatModal";

import { apiService } from "@/services/apiServices";

const ProjectDevelopment: React.FC = () => {
  const { geolocation, fetchGeolocation } = useGeolocation();
  const searchParams = useSearchParams();
  const [user, setUser] = useState<User | null>(null); // usuario inicializado como `null`
  const userId = "67cb3bbe39aa155105ab1040";
  useEffect(() => {
    if (userId) {
      const fetchCustomer = async () => {
        try {
          const response: ApiResponse<User> = await apiService.getUser(userId);
          console.log("response de user en project development: ", response);
          setUser(response);
        } catch (err: unknown) {
          console.log(err);
        }
      };
      fetchCustomer();
    }
  }, [userId]);

  const [userName, setUserName] = useState<string>("");
  const [userRole, setUserRole] = useState<string>("");

  useEffect(() => {
    if (user) {
      setUserName(user.name + " " + user.lastname);
      setUserRole(user.role);
    }
  }, [user]);
  const projectId = searchParams?.keys().next().value ?? "";
  useEffect(() => {
    console.log("projectId: ", projectId);
  }, [projectId]);
  const [questionnaireId, setQuestionnaireId] = useState<string>("");

  const [projectData, setProjectData] = useState<Project | null>(null);

  const [questionnaireData, setQuestionnaireData] = useState<question[] | null>(
    null
  );

  const [customerData, setCustomerData] = useState<Customer | null>(null);

  const [customerInfo, setCustomerInfo] = useState<FilteredCustomerInfo | null>(
    null
  );

  const [files, setFiles] = useState<File[] | null>(null);

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const response = await apiService.getFilesByProjectId(projectId);
        console.log("response de files en project development: ", response);
        if (response) {
          setFiles(response.files);
        }
      } catch (error) {
        console.error("Error al obtener los archivos:", error);
      }
    };

    fetchFiles();
  }, [projectId]);

  useEffect(() => {
    console.log("files: ", files);
  }, [files]);

  useEffect(() => {
    setQuestionnaireId(projectData?.questionnaire._id || "");
  }, [projectData]);

  useEffect(() => {
    const fetchCustomerById = async () => {
      try {
        if (projectData?.purchase.customer) {
          console.log("Customer ID: ", projectData?.purchase.customer);
          const customerId = projectData?.purchase.customer;
          const response = await apiService.getCustomer(customerId);
          console.log(
            "response de Customer en project development: ",
            response
          );
          if (response) {
            setCustomerData(response.data);
          }
        }
      } catch (error) {
        console.error("Error al obtener los datos del customer:", error);
      }
    };

    fetchCustomerById();
  }, [projectData]);

  useEffect(() => {
    console.log("customerData: ", customerData);
  }, [customerData]);

  useEffect(() => {
    if (customerData) {
      const info = {
        name: customerData.name,
        lastname: customerData.lastname,
        email: customerData.email,
        phone: {
          areaCode: customerData.phone.areaCode,
          number: customerData.phone.number,
        },
        skype: customerData.skype,
      };
      setCustomerInfo(info);
    }
  }, [customerData]);

  useEffect(() => {
    console.log("customerInfo: ", customerInfo);
  }, [customerInfo]);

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

  useEffect(() => {
    console.log("projectData: ", projectData);
  }, [projectData]);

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
      <div className="">
        <NavbarWorker
          userEmail={user?.email}
          userName={userName}
          role={userRole}
          geolocation={geolocation}
        />
      </div>
      <div className="flex flex-col w-full h-full bgred-300 z[0]">
        <Section
          answersGeneral={answersGeneral}
          project={projectData}
          customer={customerInfo}
          files={files}
        />
      </div>
      <div className="fixed bottom-2 right-4">
        <ChatModal />
      </div>
    </main>
  );
};

export default ProjectDevelopment;
