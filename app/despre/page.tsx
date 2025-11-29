export const metadata = {
  title: "Despre — OWH STUDIO",
  description:
    "OWH STUDIO — studio de film din Chișinău specializat în cinema social, emisiuni live și festivalul Cronograf."
};

const valori = [
  {
    title: "Cinema cu responsabilitate socială",
    description:
      "Lucrăm cu teme sensibile și comunități vulnerabile. Construim procese etice și intime pe parcursul filmărilor."
  },
  {
    title: "Experiment și inovație vizuală",
    description:
      "Îmbinăm formate tradiționale cu tehnologie imersivă, generăm limbaje vizuale noi pentru fiecare proiect."
  },
  {
    title: "Echipă multidisciplinară",
    description:
      "Regizori, operatori, antropologi vizuali, activiști. Fiecare proiect este construit în echipe mixte."
  }
];

const echipa = [
  {
    name: "Ana Țurcanu",
    role: "Regizoare & co-fondatoare",
    bio: "Curatoare Cronograf, mentor pentru regizori debutanți și autoare de eseuri vizuale."
  },
  {
    name: "Andrei Vatamaniuc",
    role: "Creative director",
    bio: "Coordonează direcția artistică și dezvoltă formate hibride film-TV pentru regiune."
  },
  {
    name: "Valeria Drumea",
    role: "Head of Production",
    bio: "Gestionează logistică, bugete și colaborări internaționale pentru filmări on location."
  },
  {
    name: "Irina Cojocaru",
    role: "Distribuție & parteneriate",
    bio: "Responsabilă de vânzări internaționale, festival strategy și relația cu rețelele TV."
  }
];

export default function DesprePage() {
  return (
    <div className="space-y-16">
      <section className="grid gap-10 lg:grid-cols-[3fr,2fr]">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">Despre noi</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">
            OWH STUDIO — laborator de cinema independent din Chișinău.
          </h1>
          <p className="text-base text-white/70">
            Fondat în 2001, studioul a produs peste 120 de filme documentare, ficțiune și formate TV
            experimentale. Suntem inițiatorii festivalului internațional Cronograf și generatori de
            spații alternative pentru dialoguri culturale.
          </p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-transparent to-transparent p-8 text-sm text-white/70">
          <h2 className="text-xs uppercase tracking-[0.3em] text-white/40">Mantra</h2>
          <p className="mt-3">
            „Cinema-ul este instrumentul nostru de a documenta schimbarea și de a o face vizibilă. Nu
            filmăm doar povești, ci activăm conversații reale.”
          </p>
          <p className="mt-4 text-white/50">— Echipa OWH STUDIO</p>
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-3">
        {valori.map((valoare) => (
          <div
            key={valoare.title}
            className="rounded-3xl border border-white/10 bg-ink-soft/80 p-6 transition hover:border-primary/50 hover:bg-ink-soft/90"
          >
            <h2 className="text-lg font-semibold text-white">{valoare.title}</h2>
            <p className="mt-3 text-sm text-white/70">{valoare.description}</p>
          </div>
        ))}
      </section>

      <section className="space-y-6 rounded-[2.5rem] border border-white/10 bg-black/30 p-10 sm:p-16">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">Echipa de bază</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {echipa.map((membru) => (
            <div key={membru.name} className="rounded-3xl border border-white/10 bg-ink-soft/80 p-6">
              <div className="text-xs uppercase tracking-[0.3em] text-white/50">{membru.role}</div>
              <h3 className="mt-3 text-xl font-semibold text-white">{membru.name}</h3>
              <p className="mt-3 text-sm text-white/70">{membru.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[2.5rem] border border-white/10 bg-ink-soft/80 p-10 sm:p-16">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">Parteneriate și rezidențe</h2>
        <p className="mt-4 text-sm text-white/70">
          Colaborăm cu rețele europene de cinema, platforme media și organizații civice. Dezvoltăm
          programe de rezidență pentru regizori emergenți și oferim mentorat pentru documentar social.
        </p>
        <div className="mt-6 grid gap-4 text-xs uppercase tracking-[0.3em] text-white/40 sm:grid-cols-3">
          <span className="rounded-full border border-white/10 px-4 py-3 text-center">
            Eave Change Program
          </span>
          <span className="rounded-full border border-white/10 px-4 py-3 text-center">
            One World Brussels
          </span>
          <span className="rounded-full border border-white/10 px-4 py-3 text-center">
            Institutul Cultural Român
          </span>
        </div>
      </section>
    </div>
  );
}
