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
  purchases: Purchase[] | undefined;
}

const ShowCustomers: React.FC<ShowCustomersProps> = ({
  customers,
  purchases,
}) => {
  const handleTogglePurchaseInfo = (element: string) => {
    const purchase = document.getElementById(element);
    purchase?.classList.toggle("max-h-0");
    purchase?.classList.toggle("p-2");
  };

  return (
    <section className="bgred-400 h-full w-[90%] place-self-center flex flex-col gap-2 ">
      <div className="pl-2">
        <h1 className="text-3xl text-[#6d786f] font-bold">Customers</h1>
      </div>
      <div className="flex flex-col gap-2 py-2 overflow-y-auto .noScrollBar">
        {customers.map((customer, index) => {
          const customerPurchases = purchases?.filter(
            (purchase) => purchase.customer._id === customer._id
          );

          return (
            <div className="flex flex-col" key={index}>
              <div
                className="text-white p-2 flex gap-2 items-center rounded-md bg-[#858e5b] cursor-pointer"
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
                className="text-black px-8 bg-gray-100 max-h-0 overflow-hidden flex max-sm:flex-col gap-1 rounded-b-md border-[#858e5b] border-t-0 transition-height duration-300"
              >
                <div className="flex flex-col sm:w-[50%]">
                  <p className="flex gap-2 items-center">
                    <MdEmail /> {customer.email}
                  </p>
                  <p className="flex gap-2 items-center">
                    <FaPhone /> {customer.phone.areaCode}{" "}
                    {customer.phone.number}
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
                <div className="flex flex-col sm:w-[50%]">
                  <div className="flex items-center gap-1">
                    <BiSolidPurchaseTag />
                    <p className="text-black">Purchases:</p>
                  </div>
                  <div className="flex flex-col bg-gray-200 max-h-[300px] w-full h-full overflow-y-auto p-2 rounded-md">
                    {customerPurchases && customerPurchases.length > 0 ? (
                      customerPurchases.map((purchase, pIndex) => (
                        <div
                          key={pIndex}
                          className="flex flex-col gap-2 p-2 border-b border-gray-400"
                        >
                          <div
                            className="flex cursor-pointer"
                            onClick={() =>
                              handleTogglePurchaseInfo(
                                `c${index}pInfo${pIndex}`
                              )
                            }
                          >
                            <p>
                              <strong>#{pIndex + 1}:</strong> {purchase.name}
                            </p>
                          </div>
                          <div
                            id={`c${index}pInfo${pIndex}`}
                            className={` max-h-0 overflow-hidden`}
                          >
                            <p>
                              - {purchase.product.name} {purchase.product.type}
                            </p>
                            <div>
                              <h3>Extras:</h3>
                              <div className="flex flex-col pl-2">
                                {purchase.extras.some(
                                  (extra) => extra.isActive
                                ) ? (
                                  purchase.extras.map(
                                    (extra, eIndex) =>
                                      extra.isActive && (
                                        <div key={eIndex}>
                                          <p>{extra.extra.name}</p>
                                        </div>
                                      )
                                  )
                                ) : (
                                  <p className="text-gray-500">
                                    No extras included
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-600">No purchases found.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ShowCustomers;
