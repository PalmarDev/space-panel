"use client";

import React from "react";
import dynamic from "next/dynamic";

const PanelWorker = dynamic(
  () => import("@/components/PanelWorker/PanelWorker"),
  { ssr: false }
);

const PanelWorkerPage: React.FC = () => {
  return <PanelWorker />;
};

export default PanelWorkerPage;
