import React from "react";
import { INITIAL_LISTINGS } from "@/data/mockData";
import ListingDetailClient from "./ListingDetailClient";

export function generateStaticParams() {
  return INITIAL_LISTINGS.map((l) => ({ id: l.id }));
}

export default function ListingDetailPage({ params }: { params: { id: string } }) {
  return <ListingDetailClient id={params.id} />;
}
