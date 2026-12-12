import type { Metadata } from "next";
import { Suspense } from "react";
import { getWorks } from "@/lib/works";
import PersonalProjectClient from "./PersonalProjectClient";

export const revalidate = 60;
export const metadata: Metadata = { title: "Personal work" };

export default async function PersonalProjectPage() {
  const works = await getWorks("personal");
  return (
    <Suspense>
      <PersonalProjectClient works={works} />
    </Suspense>
  );
}
