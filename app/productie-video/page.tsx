import Link from "next/link";

export const metadata = {
  title: "Producție video — OWH STUDIO",
  description:
    "Servicii complete de producție video la OWH STUDIO: de la dezvoltare creativă până la post-producție și distribuție."
};

const etape = [
  {
    title: "Strategie creativă",
    description:
      "Ateliere de descoperire, mapare audiență și definirea indicatorilor de impact. Echipa de creație livrează concept tratament și plan de distribuție."
  },
  {
    title: "Pre-producție",
    description:
      "Casting, scouting de locații, storyboard interactiv, moodboards și previzualizare tehnică. Obținem autorizații și pregătim calendarul de filmare."
  },
  {
    title: "Filmări modulare",
    description:
      "Echipă de operatori și regizori cu experiență în film documentar și ficțiune. Workflow digital-first cu monitorizare color live, DIT și ingest securizat."
  },
  {
    title: "Post-producție",
    description:
      "Montaj, colorizare HDR, sound design, mix Dolby Atmos, VFX generativ și localizare multilingvă. Export adaptat pentru cinema, TV și digital."
  },
  {
    title: "Distribuție",
    description:
      "Livrăm adaptări pentru social media, formate vertical video și campanii interactive pe platforme digitale. Sincronizăm campania cu media partenerii."
  }
];

const studiiCaz = [
  {
    client: "UN Women Moldova",
    titlu: "Campania #NuTac",
    descriere:
      "Serie de micro-documentare despre vocile femeilor din comunitățile rurale. Am construit un format participativ și am lansat instalații audio itinerante.",
    rezultat: "500K vizualizări organice · 12 premii la festivaluri de film social."
  },
  {
    client: "Teatrul Național „Mihai Eminescu”",
    titlu: "Manifest vizual pentru scena nouă",
    descriere:
      "Spot cinematografic filmat într-un singur cadru cu coregrafie și lumini programabile. Pre-producție în 10 zile, filmare cu 6 camere sincronizate.",
    rezultat: "Creștere cu 45% a vânzărilor de bilete în primele două săptămâni."
  }
];

export default function ProductieVideoPage() {
  return (
    <div className="space-y-20">
      <section className="space-y-6">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Servicii</p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">
          Producție video integrată pentru branduri, ONG-uri și instituții culturale.
        </h1>
        <p className="max-w-2xl text-base text-white/70">
          Ne specializăm în storytelling documentar și ficțiune socială, cu ADN vizual curajos. Echipa
          acoperă toate etapele producției și oferă consultanță strategică pentru distribuția
          multiplatformă.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {etape.map((etapa) => (
          <div
            key={etapa.title}
            className="rounded-3xl border border-white/10 bg-ink-soft/80 p-6 transition hover:border-primary/50 hover:bg-ink-soft/90"
          >
            <h2 className="text-lg font-semibold text-white">{etapa.title}</h2>
            <p className="mt-3 text-sm text-white/70">{etapa.description}</p>
          </div>
        ))}
      </section>

      <section className="space-y-10 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-primary/10 via-transparent to-transparent p-10 sm:p-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">Studii de caz</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Formate validate în comunități reale.
            </h2>
          </div>
          <Link
            href="/contacte"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
          >
            Cere estimare
          </Link>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          {studiiCaz.map((caz) => (
            <article
              key={caz.titlu}
              className="rounded-3xl border border-white/10 bg-black/30 p-8 transition hover:border-primary/60"
            >
              <div className="text-xs uppercase tracking-[0.3em] text-white/50">{caz.client}</div>
              <h3 className="mt-3 text-2xl font-semibold text-white">{caz.titlu}</h3>
              <p className="mt-4 text-sm text-white/70">{caz.descriere}</p>
              <p className="mt-6 text-xs uppercase tracking-[0.3em] text-primary">{caz.rezultat}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-[2.5rem] border border-white/10 bg-ink-soft/80 p-10 sm:p-16">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Workshop de co-creație pentru echipa ta.
        </h2>
        <p className="mt-4 text-sm text-white/70">
          Organizăm sprint-uri creative și consultanță personalizată pentru departamentele de comunicare
          sau echipele editoriale.
        </p>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/contacte"
            className="inline-flex items-center justify-center rounded-full border border-primary/60 bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink transition hover:-translate-y-1"
          >
            Rezervă o sesiune
          </Link>
          <Link
            href="/bilete"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
          >
            Participă la următorul demo
          </Link>
        </div>
      </section>
    </div>
  );
}
