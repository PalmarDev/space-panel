// const ProjectDevelopment: React.FC = () => {
//   return <></>;
// };

// export default ProjectDevelopment;

"use client";

import React, { useEffect, useState } from "react";
import { useGeolocation } from "@/context/GeolocationContext";
import { useSession } from "next-auth/react";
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
  const sessionData = useSession();
  const { data: session } = useSession();
  const userId = session?.user?.id;
  useEffect(() => {
    console.log("1. Project Development: data - ", sessionData);
  }, [sessionData]);
  // const userId = "67cb3bbe39aa155105ab1040";
  useEffect(() => {
    if (userId) {
      const fetchCustomer = async () => {
        try {
          const response: ApiResponse<User> = await apiService.getUser(userId);
          setUser(response);
        } catch (err: unknown) {
          console.error(err);
        }
      };
      fetchCustomer();
    }
  }, [userId]);

  useEffect(() => {
    if (user) {
      console.log("2. Project Development: user - ", user);
    }
  }, [user]);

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
    console.log("3. Project Development: projectId - ", projectId);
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
    console.log("4. Project Development: files - ", files);
  }, [files]);

  useEffect(() => {
    setQuestionnaireId(projectData?.questionnaire._id || "");
  }, [projectData]);

  useEffect(() => {
    const fetchCustomerById = async () => {
      try {
        if (projectData?.purchase.customer) {
          const customerId = projectData?.purchase.customer;
          const response = await apiService.getCustomer(customerId);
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
    console.log("5. Project Development: customerData - ", customerData);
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
    console.log("6. Project Development: customerInfo - ", customerInfo);
  }, [customerInfo]);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await apiService.getProjectById(projectId);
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
    console.log("7. Project Development: projectData - ", projectData);
  }, [projectData]);

  useEffect(() => {
    const fetchQuestionnaireData = async () => {
      if (questionnaireId) {
        try {
          const response = await apiService.getQuestionnaireById(
            questionnaireId
          );
          if (response) {
            setQuestionnaireData(response.questionnaire.questions);
          }
        } catch (error) {
          console.error("Error al obtener los datos del questionnaire:", error);
        }
      }
    };
    fetchQuestionnaireData();
  }, [questionnaireId]);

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
          questionnaireData={questionnaireData}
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
