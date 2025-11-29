import Link from "next/link";

export const metadata = {
  title: "Bilete — OWH STUDIO",
  description: "Rezervă bilete la proiecțiile și evenimentele OWH STUDIO și festivalul Cronograf."
};

const events = [
  {
    title: "Proiecție specială · Orașul fără umbră",
    date: "24 iulie 2024 · 19:30",
    location: "OWH Studio Hall · Chișinău",
    description:
      "Proiecție în avant-premieră și discuție cu echipa filmului. Locuri limitate, include instalație VR.",
    status: "Disponibil"
  },
  {
    title: "Cronograf Stories · Live Session",
    date: "01 august 2024 · 21:00",
    location: "Grădina Publică \"Ștefan cel Mare\"",
    description:
      "Serile de film în aer liber cu feed live din studioul mobil Cronograf Stories. Q&A cu invitați internaționali.",
    status: "Înscriere"
  },
  {
    title: "Atelier · Video activism pentru ONG-uri",
    date: "06 august 2024 · 10:00",
    location: "OWH Playroom · Chișinău & online",
    description:
      "Workshop intensiv de storytelling vizual, dedicat organizațiilor civice. Include resurse și șablon de campanie.",
    status: "Ultimele locuri"
  }
];

export default function BiletePage() {
  return (
    <div className="space-y-16">
      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Bilete & rezervări</p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">
          Evenimente OWH STUDIO & festivalul Cronograf.
        </h1>
        <p className="max-w-2xl text-sm text-white/70">
          Rezervă locuri la proiecții, workshop-uri și transmisiuni live. Confirmarea se face pe e-mail
          în termen de 24h.
        </p>
      </section>

      <section className="space-y-6">
        {events.map((event) => (
          <article
            key={event.title}
            className="grid gap-6 rounded-3xl border border-white/10 bg-ink-soft/80 p-8 lg:grid-cols-[2fr,1fr]"
          >
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-white">{event.title}</h2>
              <p className="text-sm text-white/70">{event.description}</p>
            </div>
            <div className="flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-black/30 p-6">
              <div className="space-y-2 text-sm text-white/70">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">{event.date}</p>
                <p>{event.location}</p>
              </div>
              <div className="flex flex-col gap-3 text-xs uppercase tracking-[0.3em]">
                <span className="rounded-full border border-primary/40 px-4 py-2 text-primary">
                  {event.status}
                </span>
                <Link
                  href="https://owh.studio/bilete"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3 text-white/70 transition hover:border-white/40 hover:text-white"
                >
                  Rezervă loc
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-primary/10 via-transparent to-transparent p-10 text-center sm:p-16">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Ai un eveniment privat?
        </h2>
        <p className="mt-4 text-sm text-white/70">
          Putem personaliza proiecția, organizăm Q&A cu echipa artistică și asigurăm streaming hibrid.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="mailto:events@owh.studio"
            className="inline-flex items-center justify-center rounded-full border border-primary/60 bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink transition hover:-translate-y-1"
          >
            Solicită ofertă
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
