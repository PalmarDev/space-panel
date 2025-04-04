"use client";

import React, { useState } from "react";

import AddUser from "./AddUser/AddUser";

import { User } from "@/utils/dataInterface";

import { CgDetailsMore } from "react-icons/cg";

import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { FaUserTie } from "react-icons/fa";

import { HiUsers } from "react-icons/hi2";

import { TbBriefcase2Filled } from "react-icons/tb";

import { FaPaintBrush } from "react-icons/fa";
import { TbShieldCheckFilled } from "react-icons/tb";
import { FaLock } from "react-icons/fa";

import { RiPoliceBadgeFill } from "react-icons/ri";
import { se } from "date-fns/locale";

const toggleInfo = (parent: string, element: string) => {
  const toggler = document.getElementById(parent);
  const info = document.getElementById(element);
  info?.classList.toggle("max-h-0");
  info?.classList.toggle("p-2");
  info?.classList.toggle("border-2");
  toggler?.classList.toggle("rounded-t-md");
  toggler?.classList.toggle("rounded-md");
};

interface ShowUsersProps {
  users: User[];
}

const ShowUsers: React.FC<ShowUsersProps> = ({ users }) => {
  const [selectedUsers, setSelectedUsers] = useState<string>("AU");

  const handleSelectedUsers = (users: string) => {
    setSelectedUsers(users);
  };

  const filteredUsers =
    selectedUsers === "AU"
      ? users
      : users.filter((user) => user.role === selectedUsers);

  return (
    <section className="bgred-400 h-full w-[90%] place-self-center flex flex-col gap-2">
      <div className="flex w-full justify-between px-4 gap-1">
        <div className="">
          <h1 className="text-3xl text-[#6d786f] font-bold">Users</h1>
        </div>
        <div className="flex gap-1 items-center pl-2 ">
          <AddUser />
        </div>
      </div>
      <div className="flex-col flex p-4 bgblue-300 h-full overflow-hidden">
        <div className="flex bgblue-200 border-1 border-[#6d786f]  rounded-lg  w-[70%] md:w-[50%] place-self-center overflow-x-auto noScrollBar  h-[15%]">
          {[
            {
              id: "AU",
              index: 0,
              icon: <HiUsers />,
            },
            {
              id: "PM",
              index: 1,
              icon: <TbBriefcase2Filled />,
            },
            {
              id: "DS",
              index: 2,
              icon: <FaPaintBrush />,
            },
            {
              id: "QA",
              index: 3,
              icon: <TbShieldCheckFilled />,
            },
            {
              id: "ADMIN",
              index: 4,
              icon: <FaLock />,
            },
          ].map(({ id, index, icon }) => (
            <div
              id={id}
              className={`flex flex-col p-4 w-[25%] cursor-pointer justify-center items-center 
                ${
                  selectedUsers === id
                    ? "bg-[#6d786f] text-white"
                    : "text-[#6d786f]"
                }
                ${index === 0 ? "rounded-tl-md" : ""}
                ${index === 4 ? "rounded-tr-md" : ""}
                `}
              onClick={() => {
                handleSelectedUsers(id);
              }}
              key={id}
            >
              <p className="text-xl sm:text-3xl">{icon}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-col bgred-300 h-[85%]">
          <div className="text-black bggreen-200 pl-2">
            <h1>
              {selectedUsers === "AU"
                ? "All Users"
                : selectedUsers === "PM"
                ? "Project Managers"
                : selectedUsers === "DS"
                ? "Designers"
                : selectedUsers === "QA"
                ? "Quality Assurance"
                : selectedUsers === "ADMIN"
                ? "Administrators"
                : "Role not selected"}
            </h1>
          </div>
          <div className="flex flex-col gap-2 p-2 border-1 border-[#6d786f] rounded-md overflow-y-auto .noScrollBar bgyellow-200 h-full  ">
            {filteredUsers.map((user, index) => (
              <div className="flex flex-col " key={index}>
                <div
                  className={`text-white p-2 flex gap-2 select-none items-center rounded-md bg-[#858e5b]  transition-all  cursor-pointer`}
                  id={`c${index}`}
                  onClick={() => toggleInfo(`c${index}`, `cInfo${index}`)}
                >
                  <CgDetailsMore />

                  <p>
                    {user.name} {user.lastname}
                  </p>
                </div>
                <div
                  id={`cInfo${index}`}
                  className={`text-black px-8 bgrose-500 max-h-0 overflow-hidden transition-all duration-300  flex flex-col gap-1 rounded-b-md  border-[#858e5b] bg-gray-200 rounde-t-md`}
                >
                  <p className="flex gap-2 items-center">
                    <MdEmail />
                    {user.email}
                  </p>
                  <p className="flex gap-2 items-center">
                    <FaPhone />
                    {user.phone.areaCode} {user.phone.number}
                  </p>
                  <p className="flex gap-2 items-center">
                    {user.role === "ADMIN" ? (
                      <RiPoliceBadgeFill />
                    ) : (
                      <FaUserTie />
                    )}
                    {user.role === "ADMIN"
                      ? "Administrator"
                      : user.role === "DS"
                      ? "Designer"
                      : user.role === "PM"
                      ? "Project Manager"
                      : user.role === "QA"
                      ? "Quality Assurance"
                      : "Desconocido"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowUsers;
