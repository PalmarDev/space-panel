"use client";

import { use, useEffect, useState } from "react";

import { apiService } from "@/services/apiServices";
import { useSession } from "next-auth/react";
import { useGeolocation } from "@/context/GeolocationContext";

import NavbarWorker from "@/components/NavbarWorker";

import AsideWorker from "@/components/AsideWorker";

import ChatModal from "@/components/ChatModal";

import { User, Project, Purchase, ApiResponse, Transaction } from "@/utils/dataInterface";

import Section from "./Section";

const PanelWorker: React.FC = () => {
  const { data: session } = useSession();
  const userId = "67cb3bbe39aa155105ab1040";

  const { geolocation, fetchGeolocation } = useGeolocation();

  const [isAsideOpen, setIsAsideOpen] = useState<boolean>(true);
  const [asideSelectedOption, setAsideSelectedOption] = useState<string>("projects");
  const [loading, setLoading] = useState<boolean>(true);

  const sessionData = session?.user;

  useEffect(() => {
    console.log("Session", sessionData);
  }, [sessionData]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timeoutId); // Limpia el timeout si el componente se desmonta
  }, []);

  const [user, setUser] = useState<User | null>(null); // usuario inicializado como `null`

  useEffect(() => {
    if (userId) {
      const fetchCustomer = async () => {
        try {
          const response: ApiResponse<User> = await apiService.getUser(userId);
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

  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response: ApiResponse<Project[]> = await apiService.getProjects();
        console.log("respuesta de projects del frontend: ", response);
        setProjects(response);
      } catch (err: unknown) {
        console.log(err);
      }
    };
    fetchProjects();
  }, [userId]);

  useEffect(() => {
    console.log("projects en projects UE: ", projects);
  }, [projects]);

  const [purchases, setPurchases] = useState<Purchase[]>([]);

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const response: ApiResponse<Purchase[]> = await apiService.getPurchases();
        console.log("respuesta de purchases del frontend: ", response);
        setPurchases(response.data);
      } catch (err: unknown) {
        console.log(err);
      }
    };
    fetchPurchases();
  }, [userId]);

  useEffect(() => {
    console.log("purchases en purchases UE: ", purchases);
  }, [purchases]);

  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response: ApiResponse<Transaction[]> = await apiService.getTransactions();
        console.log("respuesta de transaction del frontend: ", response);
        setTransactions(response.data);
      } catch (err: unknown) {
        console.log(err);
      }
    };
    fetchTransactions();
  }, [userId]);

  useEffect(() => {
    console.log("transactions en transactions UE: ", transactions);
  }, [transactions]);

  const toggleAside = () => {
    setIsAsideOpen((prev) => !prev);
  };

  const toggleSiteContainer = (tag: string) => {
    const container = document.getElementById(`siteContainer`);
    if (tag !== asideSelectedOption) {
      if (container?.classList.contains("togglePanel")) {
        setAsideSelectedOption(tag);
        container?.classList.remove("togglePanel");
      } else {
        container?.classList.add("togglePanel");
        setTimeout(() => {
          setAsideSelectedOption(tag);
        }, 300);
        setTimeout(() => {
          container?.classList.remove("togglePanel");
        }, 300);
      }
    } else if (tag === asideSelectedOption) {
      if (container?.classList.contains("togglePanel")) {
        container?.classList.remove("togglePanel");
      }
    }
  };

  const closeSiteContainer = () => {
    const container = document.getElementById(`siteContainer`);
    if (container?.classList.contains("togglePanel")) {
      return;
    } else {
      container?.classList.add("togglePanel");
    }
  };

  return loading ? (
    <div className='bgwhite absolute h-full w-full top-0 z-[1000] bgred-300 flex justify-center items-center'>
      <video autoPlay muted className='objectcover h-full w-full max-w-[650px]'>
        <source
          src='https://github.com/BPM94/SCCTMD/raw/main/LoadingAnimationSpaceCreation.mp4'
          type='video/mp4'
        />
        Your browser does not support the video tag.
      </video>
    </div>
  ) : (
    <main className='flex flex-col h-full w-full relative bgrose-400 gap-2'>
      <NavbarWorker
        userEmail={user?.email}
        userName={userName}
        role={userRole}
        geolocation={geolocation}
      />
      <AsideWorker
        toggleAside={toggleAside}
        isAsideOpen={isAsideOpen}
        toggleSiteContainer={toggleSiteContainer}
        asideSelectedOption={asideSelectedOption}
      />
      <div className='absolute h-screen w-full '>
        <Section
          closeSiteContainer={closeSiteContainer}
          asideSelectedOption={asideSelectedOption}
          user={user}
          projects={projects}
          purchases={purchases}
          transactions={transactions}
        />
      </div>
      <div className='flex p2 bgred-200 absolute bottom-[10px] items-end right-[10px] z-[3000]'>
        <ChatModal />
      </div>
    </main>
  );
};

export default PanelWorker;
