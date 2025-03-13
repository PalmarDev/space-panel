"use client";

import React from "react";

import { Purchase, Transaction } from "@/utils/dataInterface";

import Section from "./Section";

interface PurchasesProps {
  purchases: Purchase[];
  transactions: Transaction[];
}

const Purchases: React.FC<PurchasesProps> = ({ purchases, transactions }) => {
  return <Section purchases={purchases} transactions={transactions} />;
};

export default Purchases;
