"use client";

import React from "react";
import { CgDetailsMore } from "react-icons/cg";
import { Tooltip } from "@heroui/tooltip";

import { Purchase, Transaction } from "@/utils/dataInterface";

import { format, toZonedTime } from "date-fns-tz";

const formatDate = (isoDate: string) => {
  const timeZone = "UTC"; // Puedes cambiar a tu zona horaria, ej. "America/New_York"
  const date = toZonedTime(new Date(isoDate), timeZone);
  return format(date, "MMMM do, yyyy");
};

interface SectionProps {
  purchases: Purchase[] | undefined;
  transactions: Transaction[] | undefined;
}

type GroupedTransactions = Record<string, Transaction[]>;

const groupTransactionsByPurchase = (
  transactions: Transaction[]
): GroupedTransactions => {
  return transactions.reduce((acc, transaction) => {
    const purchaseId = transaction.purchase._id;
    if (!acc[purchaseId]) {
      acc[purchaseId] = [];
    }
    acc[purchaseId].push(transaction);
    return acc;
  }, {} as GroupedTransactions);
};

const Section: React.FC<SectionProps> = ({ purchases, transactions }) => {
  console.log("Purchases:", purchases);
  const groupedTransactions = groupTransactionsByPurchase(transactions);
  const togglePurchase = (element: string) => {
    const purchase = document.getElementById(element);
    purchase?.classList.toggle("max-h-0");
    purchase?.classList.toggle("p-2");
  };

  const toggleTransaction = (element: string) => {
    const transaction = document.getElementById(element);
    transaction?.classList.toggle("max-h-0");
    transaction?.classList.toggle("p-2");
  };

  return (
    <section className="bgred-400 h-full w-[90%] place-self-center flex flex-col gap-2 ">
      <div className="pl-2 bgblue-400">
        <h1 className="text-3xl text-[#6d786f] font-bold">Purchases</h1>
      </div>
      <div className="flex flex-col bgyellow-200 gap-4 p-4 overflow-y-auto .noScrollBar w-full">
        {purchases?.length === 0 ? (
          <div>
            <p className="text-black text-center">No purchases found</p>
          </div>
        ) : (
          purchases?.map((purchase, index) => (
            <div
              className="text-black bgblue-200 flex gap2 justifycenter items-center flex-col border-2 border-[#858e5b] rounded-md"
              key={index}
            >
              <div
                className="flex w-full bgrose-500 select-none bg-[#858e5b] text-white cursor-pointer"
                onClick={() => togglePurchase(`purchaseContainer-${index}`)}
              >
                <div className="flex justify-center items-center p-2 bgred-300">
                  <Tooltip
                    content="Show purchase details"
                    className="bg-[#6d786f] text-xs text-gray-200"
                  >
                    <CgDetailsMore className="" />
                  </Tooltip>
                </div>
                <div className="flex flex-col pl-3 bgred-300 w-full">
                  <p className="p2 font-bold">{purchase.name}</p>
                  <p className="p2">{formatDate(purchase.createdAt)}</p>
                </div>
              </div>
              <div
                className="flex flex-col bgyellow-300 w-full max-h-0 overflow-y-hidden transition-all duration-600"
                id={`purchaseContainer-${index}`}
              >
                <div className="flex gap-1">
                  <p className="transition-all duration-600">
                    {purchase.product.name}
                  </p>
                  <p className="transition-all duration-600">
                    {purchase.product.type}
                  </p>
                </div>
                <div className="flex bgred-300">
                  <p className="transition-all duration-600">
                    Price: {purchase.total}$
                  </p>
                </div>
                <div className="flex flex-col text-sm">
                  <h3 className="font-bold">Customer:</h3>
                  <div className="flex flex-col pl-2">
                    <p>
                      {purchase.customer.name} {purchase.customer.lastname}
                    </p>
                    <p>{purchase.customer.email}</p>
                  </div>
                </div>
                <div className="flex flex-col">
                  <h2>Extras: </h2>
                  <div className="flex flex-col pl-2">
                    {purchase.extras.map(
                      (extra, index) =>
                        extra.isActive && (
                          <p
                            className="transition-all duration-600"
                            key={index}
                          >
                            {extra.extra.name}
                          </p>
                        )
                    )}
                  </div>
                  {/* Transactions */}
                  <div className="flex flex-col mt-2">
                    <h2 className="font-bold">Transactions:</h2>
                    {groupedTransactions[purchase._id]?.length ? (
                      groupedTransactions[purchase._id].map(
                        (transaction, tIndex) => (
                          <div
                            key={tIndex}
                            className="border-t border-gray-400 p-2"
                          >
                            <div className="flex justify-between ">
                              <div
                                className="flex items-center gap-1 cursor-pointer"
                                onClick={() =>
                                  toggleTransaction(
                                    `transactionContainer-${index}-${tIndex}`
                                  )
                                }
                              >
                                <CgDetailsMore className="text-xs" />
                                <p className="flex items-center gap-1">
                                  Transaction #{tIndex + 1}
                                </p>
                              </div>
                              <p>Status: {transaction.status}</p>
                            </div>
                            <div
                              className="max-h-0 overflow-hidden transition-all duration-600"
                              id={`transactionContainer-${index}-${tIndex}`}
                            >
                              <p>
                                Amount: {transaction.amount}{" "}
                                {transaction.currency}
                              </p>
                              <p>
                                Created At: {formatDate(transaction.createdAt)}
                              </p>
                            </div>
                          </div>
                        )
                      )
                    ) : (
                      <p>No transactions available</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default Section;
