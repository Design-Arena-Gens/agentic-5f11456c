import { getFilmBySlug, films } from "@/data/films";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return films.map((film) => ({ slug: film.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const film = getFilmBySlug(params.slug);
  if (!film) {
    return {
      title: "Film — OWH STUDIO"
    };
  }

  return {
    title: `${film.title} — OWH STUDIO`,
    description: film.synopsis
  };
}

export default function FilmPage({ params }: Props) {
  const film = getFilmBySlug(params.slug);

  if (!film) {
    notFound();
  }

  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: film.backdrop }}
        />
        <div className="relative grid gap-10 bg-ink/80 p-10 backdrop-blur-lg sm:p-16 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-black/50 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/70">
              {film.year} · {film.duration} · Regia {film.director}
            </span>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">{film.title}</h1>
            <p className="text-lg text-white/70">{film.tagline}</p>
          </div>
          <div className="space-y-4 rounded-3xl border border-white/10 bg-black/40 p-6 text-sm text-white/70">
            <h2 className="text-xs uppercase tracking-[0.3em] text-white/50">Genuri</h2>
            <p>{film.genres.join(" · ")}</p>
            <h2 className="text-xs uppercase tracking-[0.3em] text-white/50">Premii</h2>
            <ul className="space-y-2">
              {film.awards.map((award) => (
                <li key={award} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: film.color }} />
                  <span>{award}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-12 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-white">Sinopsis</h2>
          <p className="text-base leading-relaxed text-white/70">{film.synopsis}</p>
          <div className="rounded-3xl border border-white/10 bg-ink-soft/80 p-8">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/50">
              Note de producție
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              {film.productionNotes.map((note) => (
                <li key={note} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full" style={{ backgroundColor: film.color }} />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <aside className="space-y-8 rounded-3xl border border-white/10 bg-ink-soft/80 p-8">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/50">
              Distribuție & echipă
            </h3>
            <p className="text-sm text-white/70">
              Distribuție internațională open-call. Oferim materiale promo, subtitrări și kit media în
              română, engleză și franceză.
            </p>
            <Link
              href="mailto:sales@owh.studio"
              className="inline-flex items-center justify-center rounded-full border border-primary/60 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary transition hover:bg-primary hover:text-ink"
            >
              Solicitați kit-ul
            </Link>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/50">Contact</h3>
            <p className="text-sm text-white/70">
              Manager distribuție: <br />
              <strong className="text-white">Irina Cojocaru</strong> ·{" "}
              <a href="mailto:irina@owh.studio" className="underline decoration-dotted underline-offset-2">
                irina@owh.studio
              </a>
            </p>
            <p className="text-sm text-white/70">
              Press kit:{" "}
              <a href="https://owh.studio/press" className="underline decoration-dotted underline-offset-2">
                owh.studio/press
              </a>
            </p>
          </div>
        </aside>
      </section>

      <section className="rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-primary/15 via-transparent to-transparent p-10 sm:p-16">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Programează o proiecție cu echipa OWH.
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-white/70">
          Organizăm Q&A-uri, workshop-uri pentru licee și sesiuni cu activiști civici din regiune.
        </p>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/bilete"
            className="inline-flex items-center justify-center rounded-full border border-primary/60 bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink transition hover:-translate-y-1"
          >
            Rezervă proiecția
          </Link>
          <Link
            href="/contacte"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
          >
            Contact direct
          </Link>
        </div>
      </section>
    </div>
  );
}
