import Link from "next/link";
import type { Film } from "@/data/films";

type FilmCardProps = {
  film: Film;
  big?: boolean;
};

export default function FilmCard({ film, big = false }: FilmCardProps) {
  return (
    <Link
      href={`/filme/${film.slug}`}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 transition duration-500 hover:-translate-y-1 hover:border-white/30 hover:shadow-[0_24px_60px_rgba(0,0,0,0.4)] ${
        big ? "col-span-full lg:col-span-2" : ""
      }`}
    >
      <div
        className="absolute inset-0 transition duration-500 group-hover:scale-105"
        style={{ backgroundImage: film.backdrop, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="relative flex h-full flex-col justify-between bg-ink/70 p-6 backdrop-blur-md sm:p-8">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-white/60">
            {film.year} · {film.duration}
          </span>
          <h3 className="text-2xl font-semibold text-white sm:text-3xl">{film.title}</h3>
          <p className="text-sm text-white/70">{film.tagline}</p>
        </div>
        <div className="mt-8 flex items-center justify-between text-xs font-medium uppercase tracking-[0.25em] text-white/50">
          <span>{film.genres.join(" • ")}</span>
          <span className="rounded-full border border-white/20 px-4 py-2 text-white/80 transition group-hover:border-primary/60 group-hover:text-primary">
            Citește
          </span>
        </div>
      </div>
    </Link>
  );
}
