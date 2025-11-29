import FilmCard from "@/components/FilmCard";
import Link from "next/link";
import { films } from "@/data/films";

const productieHighlights = [
  {
    title: "Concept & scenariu",
    description:
      "Traducem misiunea brandului în storytelling cinematografic, de la research la storyboard interactiv."
  },
  {
    title: "Filmări modulare",
    description:
      "Echipă agilă, tehnologie LED, camere full-frame și workflow live color pentru livrare rapidă."
  },
  {
    title: "Post-producție imersivă",
    description:
      "Colorizare HDR, mixaj Dolby Atmos, VFX generativ și localizare multilingvă pentru audiențe globale."
  }
];

const emisiuni = [
  {
    name: "Laboratorul de Conversații",
    description:
      "Seria hibridă film + podcast care aduce în prim-plan comunitățile emergente din regiune.",
    cadence: "Săptămânal",
    platform: "YouTube · Moldova 1"
  },
  {
    name: "DocuCity Live",
    description:
      "Evenimente live transmise din spații non-convenționale, cu public, improvizație și AR în timp real.",
    cadence: "Lunar",
    platform: "OWH Play"
  },
  {
    name: "Cronograf Stories",
    description:
      "Micro-documentare filmate în timpul festivalului dedicat vocilor emergente din cinematografia est-europeană.",
    cadence: "În sezon",
    platform: "CRONOGRAF TV"
  }
];

const rentalPacks = [
  {
    title: "Cinematic Core",
    details: ["Sony FX6 + obiective G Master", "Follow focus wireless Tilta", "Kit lumină Aputure Nova"]
  },
  {
    title: "Documentar mobil",
    details: ["Sony FX3 + gimbal RS4 Pro", "Recorder mixpre-6 + lavalieră", "Panouri LED portabile Nanlite"]
  },
  {
    title: "Virtual Stage",
    details: ["RED KOMODO 6K", "Blackmagic Atem Mini Extreme ISO", "Greenbox mobil + monitorizare HDR"]
  }
];

export default function HomePage() {
  return (
    <div className="space-y-28 lg:space-y-32">
      <section className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-ink-soft/60 px-6 py-16 shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:px-12 md:px-16 lg:px-20">
        <div className="absolute inset-0 -z-10 bg-noise opacity-40" />
        <div className="grid gap-12 lg:grid-cols-[3fr,2fr] lg:gap-16">
          <div className="space-y-8">
            <span className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white/60">
              Studio de film · Chișinău
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Construim experiențe cinematografice pentru branduri, publicații și publicul care caută
              povești curajoase.
            </h1>
            <p className="max-w-xl text-base text-white/70 sm:text-lg">
              OWH STUDIO îmbină cinema, tehnologie și activism cultural. De la filme manifest la emisiuni
              live și festivaluri imersive, co-creăm narațiuni care mișcă comunități.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/filme"
                className="inline-flex items-center justify-center rounded-full border border-primary/60 bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-ink transition hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(214,255,65,0.35)]"
              >
                Vezi arhiva de filme
              </Link>
              <Link
                href="/contacte"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
              >
                Programează o sesiune
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-10">
            <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-primary/40 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-60 w-60 rounded-full bg-accent/40 blur-3xl" />
            <div className="relative space-y-8 text-sm text-white/70">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">Manifest</p>
                <p className="mt-3 text-lg font-semibold text-white">
                  Cine am devenit într-o lume inundată de content?
                </p>
              </div>
              <p>
                Răspunsul nostru: conținut sculptat cu sens, filmat cu responsabilitate și distribuit
                cu empatie. Din 2001, studioul creează legături reale între audiențe și creatorii care
                schimbă conversațiile.
              </p>
              <div className="grid grid-cols-2 gap-6 text-xs uppercase tracking-[0.3em] text-white/50">
                <div>
                  <p className="text-3xl font-semibold text-white">120+</p>
                  <p>filme & campanii</p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-white">23</p>
                  <p>premii internaționale</p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-white">17</p>
                  <p>formate TV originale</p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-white">365</p>
                  <p>zile de platou/an</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">OWH Arhivă</p>
            <h2 className="mt-2 max-w-2xl text-3xl font-semibold text-white sm:text-4xl">
              Filme care respiră identitatea orașelor post-sovietice.
            </h2>
          </div>
          <Link
            href="/filme"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white"
          >
            Explorează arhiva
            <span className="inline-block h-[1px] w-12 bg-white/40" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {films.map((film, index) => (
            <FilmCard key={film.slug} film={film} big={index === 0} />
          ))}
        </div>
      </section>

      <section className="space-y-10 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/5 via-transparent to-white/0 p-10 sm:p-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">Producție video</p>
            <h2 className="mt-2 max-w-xl text-3xl font-semibold text-white sm:text-4xl">
              Pipeline complet pentru branduri și organizații vizionare.
            </h2>
          </div>
          <Link
            href="/productie-video"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
          >
            Descoperă procesul
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {productieHighlights.map((item) => (
            <div
              key={item.title}
              className="group rounded-3xl border border-white/10 bg-black/30 p-6 transition hover:border-primary/40 hover:bg-black/40"
            >
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-sm text-white/70">{item.description}</p>
              <div className="mt-10 h-[1px] w-full origin-left scale-x-0 bg-primary transition duration-500 group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-[2fr,3fr]">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">Emisiuni originale</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Formate TV și digital native, produse la standard internațional.
          </h2>
          <p className="text-base text-white/70">
            Platforma OWH Play găzduiește serii live, docu-podcasturi și transmisiuni co-create cu
            comunitățile creative din Moldova. Fiecare sezon integrează storytelling participativ și
            experiențe interactive pentru public.
          </p>
          <Link
            href="/emisiuni"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
          >
            Vezi toate emisiunile
          </Link>
        </div>
        <div className="grid gap-6">
          {emisiuni.map((show) => (
            <div
              key={show.name}
              className="rounded-3xl border border-white/10 bg-ink-soft/80 p-6 backdrop-blur-md transition hover:border-white/20 hover:bg-ink-soft/90"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/40">
                <span>{show.cadence}</span>
                <span>{show.platform}</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-white">{show.name}</h3>
              <p className="mt-3 text-sm text-white/70">{show.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-10 rounded-[2.5rem] border border-white/10 bg-ink-soft/80 p-10 shadow-[0_30px_80px_rgba(0,0,0,0.5)] sm:p-16 lg:grid-cols-[3fr,2fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">Camera Rental</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Echipamente curate, gata pentru filmări agile.
          </h2>
          <p className="mt-4 text-sm text-white/70">
            Pachete adaptate pentru documentar, ficțiune independentă și transmisiuni live. Testăm
            fiecare setup cu echipa noastră de operatori și oferim asistență tehnică pe platou.
          </p>
          <Link
            href="/rental"
            className="mt-6 inline-flex items-center justify-center rounded-full border border-primary/50 bg-primary/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary transition hover:bg-primary hover:text-ink"
          >
            Configurări complete
          </Link>
        </div>
        <div className="grid gap-6">
          {rentalPacks.map((pack) => (
            <div key={pack.title} className="rounded-3xl border border-white/10 bg-black/30 p-6">
              <h3 className="text-lg font-semibold text-white">{pack.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                {pack.details.map((detail) => (
                  <li key={detail} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-8 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-accent/20 via-transparent to-transparent p-10 sm:p-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">Festival</p>
            <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
              CRONOGRAF — festival internațional de film documentar.
            </h2>
          </div>
          <Link
            href="/cronograf"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
          >
            Intră în univers
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-black/30 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Selecție</p>
            <p className="mt-3 text-lg font-semibold text-white">
              Peste 60 de documentare și cinema hibrid din 25 de țări.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-black/30 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Experiență</p>
            <p className="mt-3 text-lg font-semibold text-white">
              Proiecții în aer liber, masterclass-uri, laboratoare pentru tinerii regizori.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-black/30 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Impact</p>
            <p className="mt-3 text-lg font-semibold text-white">
              Cronici, instalații media și discuții publice despre realitățile din regiune.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-[2.5rem] border border-white/10 bg-white/5 p-10 text-center text-white sm:p-16">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Colaborare</p>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Hai să articulăm împreună următoarea poveste vizuală.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-white/70">
          Trimite-ne un brief, un gând sau o provocare. Îți răspundem în 48h cu propunere de direcție
          creativă, plan de producție și echipă dedicată.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <Link
            href="/contacte"
            className="inline-flex items-center justify-center rounded-full border border-primary/60 bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink transition hover:-translate-y-1"
          >
            Scrie-ne
          </Link>
          <Link
            href="/bilete"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
          >
            Programări la proiecții
          </Link>
        </div>
      </section>
    </div>
  );
}
