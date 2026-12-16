// Elan's journal, taken from his WordPress (elanbudikusumah.wordpress.com) with his wording untouched.
// shortcut: static JSON snapshot, move to Sanity when the CMS round lands.
import posts from "@/lib/journal.json";

export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  paragraphs: string[];
  source: string;
  image: string | null;
}

export const POSTS = posts as Post[];

/** Many old titles are set in capitals; on this site they read in sentence case like every other title. */
export const titleOf = (p: Post) =>
  p.title === p.title.toUpperCase() && /[A-Z]/.test(p.title)
    ? p.title.charAt(0) + p.title.slice(1).toLowerCase()
    : p.title;

/** Most entries are in Indonesian; screen readers need to know which voice to read in. */
export const langOf = (p: Post) =>
  /\b(yang|dan|aku|tidak|ini|itu|kita|untuk|dalam|tak)\b/i.test(p.paragraphs.join(" ")) ? "id" : "en";

export const dateOf = (p: Post) =>
  new Date(`${p.date}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
