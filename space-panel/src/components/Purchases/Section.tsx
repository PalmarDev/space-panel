"use client";

import React from "react";
import { CgDetailsMore } from "react-icons/cg";
import { Tooltip } from "@heroui/tooltip";

import { Purchase, Transaction } from "@/utils/dataInterface";

interface SectionProps {
  purchases: Purchase[];
  transactions: Transaction[];
}

const Section: React.FC<SectionProps> = ({ purchases, transactions }) => {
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
    <section className="bgred-300 flex max-sm:flex-col sm:items-center sm:justify-center gap-2 h-full ">
      <div className="flex flex-col bgpurple-300  w-full max-sm:h-[48%] h-full gap-2 justifycenter items-center pb-4 ">
        <div className="text-black p-1 text-xl font-bold">Purchases:</div>
        <div className="flex flex-col bgyellow-200 gap-1 p-1 overflow-y-auto .noScrollBar w-[80%]">
          {purchases.length === 0 ? (
            <div>
              <p className="text-black text-center">No purchases found</p>
            </div>
          ) : (
            purchases.map((purchase, index) => (
              <div
                className="text-black bgblue-200 flex gap2 justifycenter items-center flex-col border-2 border-[#6d786f] rounded-md"
                key={index}
              >
                <div
                  className="flex w-full bgrose-500 bg-[#6d786f] text-white cursor-pointer"
                  onClick={() => togglePurchase(`purchaseContainer-${index}`)}
                >
                  <div className="flex justify-center items-center p-2 bgred-300">
                    <Tooltip
                      content="Show purchase details"
                      className="bg-[#848d5a] text-xs text-gray-200"
                    >
                      <CgDetailsMore className="" />
                    </Tooltip>
                  </div>
                  <div className="flex flex-col pl-3 bgred-300 w-full">
                    <p className="p2 font-bold">{purchase.name}</p>
                    <p className="p2">{purchase.createdAt}</p>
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
                  <div className="flex bg-red-300">
                    <p className="transition-all duration-600">
                      Price: {purchase.total}$
                    </p>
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
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <div className="flex flex-col bggreen-300 w-full max-sm:h-[48%] h-full gap-2 justifycenter items-center pb-4 ">
        <div className="text-black p-1 text-xl font-bold">Transactions:</div>
        <div className="flex flex-col bgred-300 overflow-y-auto .noScrollBar gap-1 p-1 w-[80%]">
          {transactions.length === 0 ? (
            <div>
              <p className="text-black text-center">No transactions found</p>
            </div>
          ) : (
            transactions.map((transaction, index) => (
              <div
                className="text-black bgblue-200 flex gap2 justifycenter items-center flex-col border-2 border-[#6d786f] rounded-md "
                key={index}
              >
                <div
                  className="flex w-full bgrose-500 bg-[#6d786f] text-white cursor-pointer"
                  onClick={() =>
                    toggleTransaction(`transactionContainer-${index}`)
                  }
                >
                  <div className="flex justify-center items-center p-2 bgred-300">
                    <Tooltip
                      content="Show transaction details"
                      className="bg-[#848d5a] text-xs text-gray-200"
                    >
                      <CgDetailsMore className="" />
                    </Tooltip>
                  </div>
                  <div className="flex">
                    <p className="p-2">{index + 1}</p>
                    <p className="p-2">{transaction.createdAt}</p>
                  </div>
                </div>
                <div
                  className="flex flex-col bgyellow-300 w-full max-h-0 overflow-y-hidden transition-all duration-600"
                  id={`transactionContainer-${index}`}
                >
                  <p className="transition-all duration-600">
                    Amount: {transaction.amount}
                  </p>
                  <p className="transition-all duration-600">
                    Currency: {transaction.currency}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Section;
