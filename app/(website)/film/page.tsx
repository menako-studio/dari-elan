import type { Metadata } from "next";
import FilmClient from "./FilmClient";
import { FILMS } from "@/lib/films";

export const metadata: Metadata = { title: "Film", description: "Short films by Elan Budikusumah." };

export default function FilmPage() {
  return <FilmClient films={FILMS} />;
}
