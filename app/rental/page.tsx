import Link from "next/link";

export const metadata = {
  title: "Camera Rental — OWH STUDIO",
  description:
    "Servicii de închiriere echipament cinematografic: camere, lumină, sunet și suport tehnic în Chișinău."
};

const categories = [
  {
    title: "Camere cinema",
    items: ["RED KOMODO 6K", "Sony FX9", "Sony FX6", "Blackmagic Pocket 6K Pro", "Sony FX3"]
  },
  {
    title: "Optică & grip",
    items: [
      "Set obiective Sigma Cine FF",
      "Zeiss CP.3 Prime",
      "Tilta Nucleus-M",
      "Gimbal DJI Ronin RS4 Pro",
      "Slider motorizat Edelkrone"
    ]
  },
  {
    title: "Lumină inteligentă",
    items: [
      "Aputure 600d Pro + F10",
      "Aputure Nova P300c",
      "Nanlite Pavotube II",
      "Astera Titan tubes",
      "Negative fill + butterfly 12x12"
    ]
  },
  {
    title: "Sunet & monitorizare",
    items: [
      "Sound Devices MixPre-6 II",
      "Sennheiser G4 wireless kit",
      "Boom Schoeps CMC6",
      "Monitoare SmallHD Cine 7",
      "Sistem intercom Hollyland"
    ]
  }
];

export default function RentalPage() {
  return (
    <div className="space-y-16">
      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Camera rental</p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">
          Echipament cinematografic pregătit pentru proiecte agile.
        </h1>
        <p className="max-w-2xl text-sm text-white/70">
          Platou modular în Chișinău, testare pre-filmare și suport tehnic complet. Gestionăm logistic
          filmări în Moldova, România și Ucraina.
        </p>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        {categories.map((category) => (
          <div key={category.title} className="rounded-3xl border border-white/10 bg-ink-soft/80 p-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">{category.title}</h2>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/50">
                Disponibilitate 24/7
              </span>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              {category.items.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="grid gap-8 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-accent/15 via-transparent to-transparent p-10 sm:p-16 lg:grid-cols-[3fr,2fr]">
        <div className="space-y-5">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Pachete personalizate și asistente de platou.
          </h2>
          <p className="text-sm text-white/70">
            Fiecare închiriere include calibrare, test tehnic și asistență oferită de operatorii noștri.
            Putem organiza training rapid pentru echipele din afara țării.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="mailto:rental@owh.studio"
              className="inline-flex items-center justify-center rounded-full border border-primary/60 bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink transition hover:-translate-y-1"
            >
              Cere ofertă
            </Link>
            <Link
              href="/contacte"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 transition hover:border-white/40 hover:text-white"
            >
              Vizitează depozitul
            </Link>
          </div>
        </div>
        <div className="space-y-6 rounded-3xl border border-white/10 bg-ink-soft/80 p-8 text-sm text-white/70">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Testare gratuită</p>
            <p className="mt-2">
              Rezervă o oră în studio pentru a testa configurația înainte de filmare. Echipă tehnică
              disponibilă pentru consultanță.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Logistică regională</p>
            <p className="mt-2">
              Livrare rapidă în Chișinău și Iași, parteneriate cu case de producție din București și
              Odesa.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">Insurance ready</p>
            <p className="mt-2">
              Contracte și polițe adaptate pentru producții internaționale, cu suport juridic local.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
