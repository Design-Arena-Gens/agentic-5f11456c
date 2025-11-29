export const metadata = {
  title: "Contacte — OWH STUDIO",
  description: "Contactează OWH STUDIO pentru colaborări, proiecte cinematografice și evenimente."
};

const contactLines = [
  { label: "General", value: "hello@owh.studio" },
  { label: "Producție", value: "production@owh.studio" },
  { label: "Rental", value: "rental@owh.studio" },
  { label: "Evenimente", value: "events@owh.studio" }
];

export default function ContactePage() {
  return (
    <div className="space-y-16">
      <section className="grid gap-10 lg:grid-cols-[2fr,3fr]">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">Contact</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">
            Scrie-ne, sună-ne sau treci pe la studio.
          </h1>
          <p className="text-sm text-white/70">
            Răspundem rapid și programăm discovery calls în maximum 48 de ore. Pentru întâlniri în
            studio, te rugăm să rezervi în prealabil.
          </p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-ink-soft/80 p-8 text-sm text-white/70">
          <h2 className="text-xs uppercase tracking-[0.3em] text-white/40">Adresa</h2>
          <p className="mt-2">
            Str. București 68, Chișinău, Moldova
            <br />
            Studio & spațiu evenimente
          </p>
          <h2 className="mt-6 text-xs uppercase tracking-[0.3em] text-white/40">Program</h2>
          <p className="mt-2">
            Luni — Vineri · 09:00 — 19:00
            <br />
            Sâmbătă · 10:00 — 16:00 (doar cu rezervare)
          </p>
          <h2 className="mt-6 text-xs uppercase tracking-[0.3em] text-white/40">Telefon</h2>
          <p className="mt-2">+373 60 123 456</p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <form className="space-y-4 rounded-3xl border border-white/10 bg-ink-soft/80 p-8">
          <div>
            <label htmlFor="nume" className="text-xs uppercase tracking-[0.3em] text-white/40">
              Nume
            </label>
            <input
              id="nume"
              placeholder="Numele complet"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-primary/50 focus:outline-none"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="email" className="text-xs uppercase tracking-[0.3em] text-white/40">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="tu@organizatie.md"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-primary/50 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="telefon" className="text-xs uppercase tracking-[0.3em] text-white/40">
                Telefon
              </label>
              <input
                id="telefon"
                type="tel"
                placeholder="+373 60 000 000"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-primary/50 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label htmlFor="mesaj" className="text-xs uppercase tracking-[0.3em] text-white/40">
              Mesaj
            </label>
            <textarea
              id="mesaj"
              rows={5}
              placeholder="Povestește-ne despre proiectul tău"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-primary/50 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full border border-primary/60 bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink transition"
          >
            Trimite mesajul
          </button>
          <p className="text-xs text-white/40">
            *Acest formular este demonstrativ. Pentru răspuns direct, scrie-ne pe hello@owh.studio.
          </p>
        </form>
        <div className="space-y-4 rounded-3xl border border-white/10 bg-black/30 p-8 text-sm text-white/70">
          <h2 className="text-xs uppercase tracking-[0.3em] text-white/40">E-mail direct</h2>
          <ul className="mt-2 space-y-3">
            {contactLines.map((item) => (
              <li key={item.label} className="flex items-center justify-between">
                <span>{item.label}</span>
                <a
                  href={`mailto:${item.value}`}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/50 transition hover:border-white/30 hover:text-white"
                >
                  {item.value}
                </a>
              </li>
            ))}
          </ul>
          <div className="rounded-3xl border border-white/10 bg-ink-soft/80 p-6 text-xs uppercase tracking-[0.3em] text-white/50">
            <p>Social media</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a href="https://instagram.com/owhstudio" className="rounded-full border border-white/10 px-4 py-2">
                Instagram
              </a>
              <a href="https://youtube.com/owhstudio" className="rounded-full border border-white/10 px-4 py-2">
                YouTube
              </a>
              <a href="https://facebook.com/owhstudio" className="rounded-full border border-white/10 px-4 py-2">
                Facebook
              </a>
              <a href="https://t.me/owhstudio" className="rounded-full border border-white/10 px-4 py-2">
                Telegram
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
