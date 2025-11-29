import FilmCard from "@/components/FilmCard";
import { films } from "@/data/films";
import Link from "next/link";

export const metadata = {
  title: "Filme — OWH STUDIO",
  description:
    "Arhiva de filme OWH STUDIO: selecție de documentare, ficțiune și formate hibride produse în Moldova."
};

export default function FilmePage() {
  return (
    <div className="space-y-20">
      <section className="space-y-8">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">Arhivă filme</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">
            Colecția noastră de filme independente și comisionate.
          </h1>
          <p className="max-w-2xl text-sm text-white/70">
            Fiecare proiect reprezintă o colaborare strânsă cu comunități, organizații și branduri
            care ne-au încredințat poveștile lor. Ne concentrăm pe narative curajoase, imagine poetică și
            experiment în post-producție.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-white/50">
          <span className="rounded-full border border-white/10 px-4 py-2">Docu-fiction</span>
          <span className="rounded-full border border-white/10 px-4 py-2">Manifest urban</span>
          <span className="rounded-full border border-white/10 px-4 py-2">Hibrid experimental</span>
          <span className="rounded-full border border-white/10 px-4 py-2">Campanii sociale</span>
        </div>
      </section>
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {films.map((film, index) => (
          <FilmCard key={film.slug} film={film} big={index % 3 === 0} />
        ))}
      </section>
      <section className="rounded-[2.5rem] border border-white/10 bg-ink-soft/80 p-10 text-center sm:p-16">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Cauți un film pentru distribuție internațională?
        </h2>
        <p className="mt-4 text-sm text-white/70">
          Scrie-ne pentru screener securizat, dosar de presă și detalii despre drepturile disponibile.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="mailto:sales@owh.studio"
            className="inline-flex items-center justify-center rounded-full border border-primary/60 bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink transition hover:-translate-y-1"
          >
            Cere screener
          </Link>
          <Link
            href="/contacte"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
          >
            Ghid de distribuție
          </Link>
        </div>
      </section>
    </div>
  );
}
