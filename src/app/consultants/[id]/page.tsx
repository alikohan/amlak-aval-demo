import React from "react";
import { CONSULTANTS } from "@/data/mockData";
import ConsultantProfileClient from "./ConsultantProfileClient";

export function generateStaticParams() {
  return CONSULTANTS.map((c) => ({ id: c.id }));
}

export default function ConsultantProfilePage({ params }: { params: { id: string } }) {
  return <ConsultantProfileClient id={params.id} />;
}
