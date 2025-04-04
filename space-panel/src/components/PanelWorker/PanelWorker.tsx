"use client";

import { useEffect, useState } from "react";

import { apiService } from "@/services/apiServices";
import { useSession } from "next-auth/react";
import { useGeolocation } from "@/context/GeolocationContext";

import NavbarWorker from "@/components/NavbarWorker";

import AsideWorker from "@/components/AsideWorker";

import ChatModal from "@/components/ChatModal";

import {
  User,
  Customer,
  Project,
  Purchase,
  ApiResponse,
  Transaction,
} from "@/utils/dataInterface";

import Section from "./Section";

const PanelWorker: React.FC = () => {
  const { data: session } = useSession();
  const userId = session?.user?.id;
  const userRole = session?.user?.role;

  const { geolocation, fetchGeolocation } = useGeolocation();

  const [isAsideOpen, setIsAsideOpen] = useState<boolean>(true);
  const [asideSelectedOption, setAsideSelectedOption] =
    useState<string>("projects");
  const [loading, setLoading] = useState<boolean>(true);

  const [customers, setCustomers] = useState<Customer[]>([]);

  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timeoutId); // Limpia el timeout si el componente se desmonta
  }, []);

  const [user, setUser] = useState<User | null>(null); // usuario inicializado como `null`

  useEffect(() => {
    if (userId && userRole === "ADMIN") {
      const fetchCustomer = async () => {
        try {
          const response: ApiResponse<User> = await apiService.getUser(userId);
          setUser(response as User);
        } catch (err: unknown) {
          console.error(err);
        }
      };
      fetchCustomer();
    }
  }, [userId, userRole]);

  const [userName, setUserName] = useState<string>("");

  useEffect(() => {
    if (user) {
      setUserName(user.name + " " + user.lastname);
    }
  }, [user]);

  const [projects, setProjects] = useState<Project[] | undefined>([]);

  useEffect(() => {
    if (userRole === "ADMIN") {
      const fetchProjects = async () => {
        try {
          const response: ApiResponse<Project[]> =
            await apiService.getProjects();
          setProjects(response as Project[]);
        } catch (err: unknown) {
          console.error(err);
        }
      };
      fetchProjects();
    } else if (userRole === "PM" || userRole === "DS" || userRole === "QA") {
      console.log("obtener proyectos de trabajadores");
      const fetchProjects = async () => {
        try {
          if (userId) {
            const response: ApiResponse<Project[]> =
              await apiService.getProjectsByTeam(userId); // Asegúrate de que userId no sea undefined();
            setProjects(response.projects as Project[]);
          }
        } catch (err: unknown) {
          console.error(err);
        }
      };
      fetchProjects();
    }
  }, [userRole, userId]);

  const [purchases, setPurchases] = useState<Purchase[] | undefined>([]);

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const response: ApiResponse<Purchase[]> =
          await apiService.getPurchases();
        setPurchases(response.data);
      } catch (err: unknown) {
        console.error(err);
      }
    };
    fetchPurchases();
  }, [userId]);

  const [transactions, setTransactions] = useState<Transaction[] | undefined>(
    []
  );

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response: ApiResponse<Transaction[]> =
          await apiService.getTransactions();
        setTransactions(response.data);
      } catch (err: unknown) {
        console.error(err);
      }
    };
    fetchTransactions();
  }, [userId]);

  useEffect(() => {
    if (userRole !== "ADMIN") {
      return;
    }
    const fetchCustomers = async () => {
      try {
        const response: ApiResponse<Customer[]> =
          await apiService.getCustomers();
        setCustomers(response as Customer[]);
      } catch (err: unknown) {
        console.error(err);
      }
    };
    fetchCustomers();
  }, [userRole]);

  useEffect(() => {
    if (userRole !== "ADMIN") {
      return;
    } else if (userRole === "ADMIN") {
      const fetchUsers = async () => {
        try {
          const response = await apiService.getUsers();
          setUsers(response as User[]);
        } catch (err: unknown) {
          console.error(err);
        }
      };
      fetchUsers();
    }
  }, [userRole]);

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
    <div className="bgwhite absolute h-full w-full top-0 z-[1000] bgred-300 flex justify-center items-center">
      <video autoPlay muted className="objectcover h-full w-full max-w-[650px]">
        <source
          src="https://github.com/BPM94/SCCTMD/raw/main/LoadingAnimationSpaceCreation.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
    </div>
  ) : (
    <main className="flex flex-col h-full w-full relative bgrose-400 gap-2">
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
        userRole={userRole}
      />
      <div className="absolute h-screen w-full ">
        <Section
          closeSiteContainer={closeSiteContainer}
          asideSelectedOption={asideSelectedOption}
          user={user}
          projects={projects}
          purchases={purchases}
          transactions={transactions}
          users={users}
          customers={customers}
        />
      </div>
      <div className="flex p2 bgred-200 absolute bottom-[10px] items-end right-[10px] z-[3000]">
        <ChatModal />
      </div>
    </main>
  );
};

export default PanelWorker;
