import { getWorks } from "@/lib/works";
import HomeClient from "./HomeClient";

export const revalidate = 60;

export default async function LandingPage() {
  const [commercial, personal] = await Promise.all([getWorks("commercial"), getWorks("personal")]);
  // The entrance hall: commissioned and personal rooms woven together, newest first per room.
  const hall = commercial.flatMap((w, i) => (personal[i] ? [w, personal[i]] : [w]));
  return <HomeClient works={[...hall, ...personal.slice(commercial.length)].slice(0, 10)} />;
}
