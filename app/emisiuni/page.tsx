export const metadata = {
  title: "Emisiuni — OWH STUDIO",
  description:
    "Emisiuni originale OWH STUDIO: Laboratorul de Conversații, DocuCity Live, Cronograf Stories."
};

const emisiuni = [
  {
    title: "Laboratorul de Conversații",
    description:
      "Format hibrid talk show + documentar, filmat în spații neconvenționale din Chișinău. Invitații sunt artiști, activiști și antreprenori sociali.",
    detalii: ["Durată: 45 min", "Live cu public", "Distribuție: YouTube, Moldova 1"],
    culoare: "#d6ff41"
  },
  {
    title: "DocuCity Live",
    description:
      "Serii live transmise din mijlocul orașului, între performance și jurnalism civic. Integrare de grafică AR și intervenții muzicale.",
    detalii: ["Durată: 60 min", "Streaming multi-cam", "Distribuție: OWH Play"],
    culoare: "#8d5bff"
  },
  {
    title: "Cronograf Stories",
    description:
      "Mini-documentare produse împreună cu echipele filmelor din competiția Cronograf. Focus pe making-of și poveștile din spatele camerei.",
    detalii: ["Durată: 12 min", "Filmări pe 16mm + digital", "Distribuție: CRONOGRAF TV"],
    culoare: "#6eb1ff"
  }
];

const resurse = [
  {
    label: "Calendar emisiuni",
    value: "Actualizat în timp real pe OWH Play",
    url: "https://owh.studio/play"
  },
  {
    label: "Kit media",
    value: "Logo-uri, cadre reprezentative, pachet social media",
    url: "https://owh.studio/media-kit"
  },
  {
    label: "Booking invitați",
    value: "Trimite propunerea ta de invitat la live@owh.studio",
    url: "mailto:live@owh.studio"
  }
];

export default function EmisiuniPage() {
  return (
    <div className="space-y-16">
      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Emisiuni OWH</p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">
          Formate originale din studioul OWH.
        </h1>
        <p className="max-w-2xl text-sm text-white/70">
          De la talk show-uri experimentale la broadcast imersiv, reinventăm modul în care comunitățile
          participă la conversații publice.
        </p>
      </section>
      <section className="grid gap-8 lg:grid-cols-3">
        {emisiuni.map((show) => (
          <article
            key={show.title}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-ink-soft/80 p-8"
          >
            <div className="space-y-4">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-ink"
                style={{ backgroundColor: show.culoare }}
              >
                TV
              </span>
              <h2 className="text-2xl font-semibold text-white">{show.title}</h2>
              <p className="text-sm text-white/70">{show.description}</p>
            </div>
            <ul className="mt-6 space-y-3 text-xs uppercase tracking-[0.3em] text-white/50">
              {show.detalii.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="grid gap-8 rounded-[2.5rem] border border-white/10 bg-black/30 p-10 sm:p-16 lg:grid-cols-[2fr,1fr]">
        <div>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Distribuie formatul nostru în rețeaua ta media.
          </h2>
          <p className="mt-4 text-sm text-white/70">
            Emisiunile pot fi licențiate pentru stații TV regionale sau platforme digitale. Oferim
            adaptări în limba română, rusă și engleză.
          </p>
        </div>
        <div className="space-y-4">
          {resurse.map((resursa) => (
            <a
              key={resursa.label}
              href={resursa.url}
              className="block rounded-3xl border border-white/10 bg-ink-soft/80 p-6 transition hover:border-white/30"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">{resursa.label}</p>
              <p className="mt-2 text-sm text-white/70">{resursa.value}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
