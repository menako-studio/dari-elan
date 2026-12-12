import type { Metadata } from "next";
import { getWorks } from "@/lib/works";
import PersonalProjectClient from "./PersonalProjectClient";

export const revalidate = 60;
export const metadata: Metadata = { title: "Personal work" };

export default async function PersonalProjectPage() {
  const works = await getWorks("personal");
  return <PersonalProjectClient works={works} />;
}
