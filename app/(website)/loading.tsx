import Brandmark from "@/components/Brandmark";

export default function Loading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center" role="status">
      <Brandmark className="h-12 w-auto mark-loading text-pink" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
