"use client";

import React, { useState, useEffect, use } from "react";
import { IoCloseOutline } from "react-icons/io5";

import ProjectsWorker from "@/components/Projects/Projects";

import { History } from "@/components/History/History";
import MyProfile from "@/components/MyProfile/MyProfile";
import WorkCalendar from "@/components/Work-Calendar/WorkCalendar";
import ShowCustomers from "@/components/ShowCustomers/ShowCustomers";
import ShowUsers from "@/components/ShowUsers/ShowUsers";

import Purchases from "@/components/Purchases/Purchases";

import {
  User,
  Customer,
  Project,
  Purchase,
  Transaction,
} from "@/utils/dataInterface";

interface SectionProps {
  closeSiteContainer: () => void;
  asideSelectedOption: string;
  user: User | null;
  projects: Project[] | undefined;
  purchases: Purchase[] | undefined;
  transactions: Transaction[] | undefined;
  customers: Customer[];
  users: User[];
}

const Section: React.FC<SectionProps> = ({
  closeSiteContainer,
  asideSelectedOption,
  user,
  projects,
  purchases,
  transactions,
  customers,
  users,
}) => {
  useEffect(() => {
    console.log("1. logged user info ", user);
  }, [user]);
  return (
    <section
      className="w-full h-full bg-cover bg-no-repeat bg-center"
      style={{
        backgroundImage: `url('https://github.com/BPM94/SCCTMD/raw/main/panel-worker/spacePanelBackground.webp')`,
      }}
    >
      <div className="relative w-full h-full">
        <div className="absolute w-full h-full gap-8 flex flex-col">
          <div
            id="siteContainer"
            className={` transition-all duration-300 overflow-hidden absolute w-full h-full bgred-300 flex max-md:pl-12 md:justify-center items-center`}
          >
            <div className="max-md:w-[90%] w-[80%] h-[70%] flex bg-white rounded-3xl shadow-md shadow-black">
              <div className="flex flex-col w-full rounded-t-3xl">
                <div className="w-full flex justify-end items-center rounded-t-3xl p-2">
                  <div
                    className="bgrose-400 cursor-pointer"
                    onClick={() => {
                      closeSiteContainer();
                    }}
                  >
                    <IoCloseOutline className="text-xl bgblue-300" />
                  </div>
                </div>
                <div
                  id="site"
                  className={`h-full w-full bggreen-300 overflow-y-auto .noScrollBar rounded-b-3xl`}
                >
                  {asideSelectedOption === "myprofile" && user && (
                    <MyProfile user={user} />
                  )}
                  {asideSelectedOption === "projects" && (
                    <ProjectsWorker projects={projects} />
                  )}
                  {asideSelectedOption === "history" && (
                    <History projects={projects} />
                  )}
                  {asideSelectedOption === "workcalendar" && <WorkCalendar />}
                  {asideSelectedOption === "purchases" && (
                    <Purchases
                      purchases={purchases}
                      transactions={transactions}
                    />
                  )}
                  {asideSelectedOption === "customers" && (
                    <ShowCustomers
                      customers={customers}
                      purchases={purchases}
                    />
                  )}
                  {asideSelectedOption === "users" && (
                    <ShowUsers users={users} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section;
