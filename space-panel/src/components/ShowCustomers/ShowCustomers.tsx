"use client";

import React from "react";

import { Customer, Purchase } from "@/utils/dataInterface";

import { CgDetailsMore } from "react-icons/cg";

import { MdEmail } from "react-icons/md";
import { MdLocationPin } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { ImSkype } from "react-icons/im";
import { MdOutlineDateRange } from "react-icons/md";

import { BiSolidPurchaseTag } from "react-icons/bi";

import { format, toZonedTime } from "date-fns-tz";

const formatDate = (isoDate: string) => {
  const timeZone = "UTC"; // Puedes cambiar a tu zona horaria, ej. "America/New_York"
  const date = toZonedTime(new Date(isoDate), timeZone);
  return format(date, "MMMM do, yyyy");
};

const toggleInfo = (parent: string, element: string) => {
  const toggler = document.getElementById(parent);
  const info = document.getElementById(element);
  info?.classList.toggle("max-h-0");
  info?.classList.toggle("p-2");
  info?.classList.toggle("border-2");
  toggler?.classList.toggle("rounded-t-md");
  toggler?.classList.toggle("rounded-md");
};

interface ShowCustomersProps {
  customers: Customer[];
  purchases: Purchase[];
}

const ShowCustomers: React.FC<ShowCustomersProps> = ({ customers }) => {
  return (
    <section className="bgred-400 h-full w-[90%] place-self-center flex flex-col gap-2 ">
      <div className="pl-2">
        <h1 className="text-3xl text-[#6d786f] font-bold">Customers</h1>
      </div>
      <div className="flex flex-col gap-2 py-2 overflow-y-auto .noScrollBar">
        {customers.map((customer, index) => (
          <div className="flex flex-col " key={index}>
            <div
              className={`text-white p-2 flex gap-2 items-center rounded-md bg-[#858e5b]  cursor-pointer`}
              id={`c${index}`}
              onClick={() => toggleInfo(`c${index}`, `cInfo${index}`)}
            >
              <CgDetailsMore />

              <p>
                {customer.name} {customer.lastname}
              </p>
            </div>
            <div
              id={`cInfo${index}`}
              className={`text-black px-8 bgrose-500 max-h-0 overflow-hidden   flex flexcol gap-1 rounded-b-md  rounde-t-md
border-[#858e5b] border-t-0 transition-height duration-300
            `}
            >
              <div className="flex flex-col w-[50%]">
                <p className="flex gap-2 items-center">
                  <MdEmail />
                  {customer.email}
                </p>
                <p className="flex gap-2 items-center">
                  <FaPhone />
                  {customer.phone.areaCode} {customer.phone.number}
                </p>
                <p className="flex gap-2 items-center">
                  <MdLocationPin /> {customer.address}
                </p>
                <p className="flex gap-2 items-center">
                  <ImSkype /> {customer.skype}
                </p>
                <p className="flex gap-2 items-center">
                  <MdOutlineDateRange /> {formatDate(customer.birthdate)}
                </p>
              </div>
              <div className="flex flex-col w-[50%]">
                <div className="flex items-center gap-1">
                  <BiSolidPurchaseTag />
                  <p className="text-black">Purchases:</p>
                </div>
                <div className="flex bg-red-300 w-full h-full overflow-y-auto noScrollBar"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShowCustomers;
