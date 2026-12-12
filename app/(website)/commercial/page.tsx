import type { Metadata } from "next";
import { getWorks } from "@/lib/works";
import CommercialClient from "./CommercialClient";

export const revalidate = 60;
export const metadata: Metadata = { title: "Commercial" };

export default async function CommercialPage() {
  const works = await getWorks("commercial");
  return <CommercialClient works={works} />;
}
