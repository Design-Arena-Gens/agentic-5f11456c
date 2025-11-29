import Link from "next/link";

export const metadata = {
  title: "CRONOGRAF — OWH STUDIO",
  description:
    "Festivalul internațional de film documentar CRONOGRAF organizat de OWH STUDIO în Chișinău."
};

const highlights = [
  {
    title: "Competiție documentar",
    description:
      "Selecție curatorială de documentare internaționale cu accent pe Europa de Est și spațiul post-sovietic."
  },
  {
    title: "Industry days",
    description:
      "Pitch sessions, one-to-one meetings și laboratoare pentru regizori emergenți, organizate cu parteneri europeni."
  },
  {
    title: "Experiențe public",
    description:
      "Proiecții în aer liber, expoziții media și instalații imersive în spații urbane reimaginare."
  }
];

const calendar = [
  { etapa: "Call for entries", perioada: "1 februarie — 15 aprilie" },
  { etapa: "Selecție oficială", perioada: "mai 2024" },
  { etapa: "Festival", perioada: "23 — 29 septembrie 2024" }
];

const bilete = [
  { tip: "Full pass", detalii: "Acces la toate proiecțiile, evenimentele industry și experiențele speciale.", pret: "1500 MDL" },
  { tip: "Day pass", detalii: "Acces complet pentru o zi la alegere, include Q&A și live sessions.", pret: "350 MDL" },
  { tip: "Student pass", detalii: "Discount 50% pentru elevi și studenți cu carnet valabil.", pret: "175 MDL" }
];

export default function CronografPage() {
  return (
    <div className="space-y-16">
      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Festival</p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">
          CRONOGRAF — festivalul internațional de film documentar.
        </h1>
        <p className="max-w-2xl text-sm text-white/70">
          De 20 de ani, Cronograf creează un spațiu sigur pentru povești reale, perspective divergente
          și cinema care schimbă percepții.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.title} className="rounded-3xl border border-white/10 bg-ink-soft/80 p-6">
            <h2 className="text-lg font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-sm text-white/70">{item.description}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-8 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-primary/10 via-transparent to-transparent p-10 sm:p-16 lg:grid-cols-[2fr,3fr]">
        <div>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Calendar 2024</h2>
          <p className="mt-4 text-sm text-white/70">
            Urmărește etapele și pregătește-te să înscrii filmul tău documentar sau proiectul hibrid.
          </p>
        </div>
        <div className="grid gap-4">
          {calendar.map((entry) => (
            <div key={entry.etapa} className="flex flex-col justify-between rounded-3xl border border-white/10 bg-black/30 p-6 text-sm text-white/70 sm:flex-row sm:items-center">
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">{entry.etapa}</span>
              <span>{entry.perioada}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[2fr,3fr]">
        <div className="rounded-3xl border border-white/10 bg-ink-soft/80 p-8">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Bilete & acces</h2>
          <p className="mt-4 text-sm text-white/70">
            Biletele pot fi cumpărate online sau în punctele fizice din Chișinău. Rezervările pentru
            grupuri și instituții culturale se fac prin e-mail.
          </p>
          <Link
            href="https://cronograf.md"
            className="mt-6 inline-flex items-center justify-center rounded-full border border-primary/60 bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink transition hover:-translate-y-1"
          >
            Vizitează cronograf.md
          </Link>
        </div>
        <div className="grid gap-4">
          {bilete.map((bilet) => (
            <div key={bilet.tip} className="rounded-3xl border border-white/10 bg-black/30 p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-lg font-semibold text-white">{bilet.tip}</span>
                <span className="text-xs uppercase tracking-[0.3em] text-primary">{bilet.pret}</span>
              </div>
              <p className="mt-3 text-sm text-white/70">{bilet.detalii}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[2.5rem] border border-white/10 bg-ink-soft/80 p-10 sm:p-16">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">Voluntari & parteneri</h2>
        <p className="mt-4 text-sm text-white/70">
          Alătură-te echipei Cronograf. Deschidem în fiecare an aplicații pentru departamentele de
          comunicare, producție și hospitality. Organizăm și un program de parteneriate pentru branduri
          culturale.
        </p>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row">
          <Link
            href="mailto:cronograf@owh.studio"
            className="inline-flex items-center justify-center rounded-full border border-primary/60 bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink transition hover:-translate-y-1"
          >
            Aplică voluntar
          </Link>
          <Link
            href="/contacte"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
          >
            Parteneriate media
          </Link>
        </div>
      </section>
    </div>
  );
}
