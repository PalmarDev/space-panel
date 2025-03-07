"use client";

import { useEffect, useState } from "react";

import axios from "axios";

import NavbarWorker from "@/components/NavbarWorker";

import AsideWorker from "@/components/AsideWorker";

import ChatModal from "@/components/ChatModal";

import { Customer } from "@/utils/dataInterface";

import Section from "./Section";

const PanelWorker: React.FC = () => {
  const [isAsideOpen, setIsAsideOpen] = useState<boolean>(true);
  const [asideSelectedOption, setAsideSelectedOption] =
    useState<string>("projects");
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timeoutId); // Limpia el timeout si el componente se desmonta
  }, []);

  const [customer, setCustomer] = useState<Customer | null>(null); // Cliente inicializado como `null`

  const getCustomer = async () => {
    try {
      const res = await axios.get<Customer>(
        "http://localhost:4000/space/customers/6789c1afce8c2f0ad7736d00"
      );
      setCustomer(res.data);
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response) {
      } else {
      }
    } finally {
    }
  };

  useEffect(() => {
    getCustomer();
  }, []);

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
      <NavbarWorker />
      <AsideWorker
        toggleAside={toggleAside}
        isAsideOpen={isAsideOpen}
        toggleSiteContainer={toggleSiteContainer}
        asideSelectedOption={asideSelectedOption}
      />
      <div className="absolute h-screen w-full ">
        <Section
          closeSiteContainer={closeSiteContainer}
          asideSelectedOption={asideSelectedOption}
        />
      </div>
      <div className="flex p2 bgred-200 absolute bottom-[10px] items-end right-[10px] z-[3000]">
        <ChatModal />
      </div>
    </main>
  );
};

export default PanelWorker;
