import Link from "next/link";

const footerLinks = [
  {
    title: "Navigare",
    items: [
      { label: "Filme", href: "/filme" },
      { label: "Producție video", href: "/productie-video" },
      { label: "Emisiuni", href: "/emisiuni" },
      { label: "Rental", href: "/rental" }
    ]
  },
  {
    title: "Studio",
    items: [
      { label: "Despre", href: "/despre" },
      { label: "Contacte", href: "/contacte" },
      { label: "CRONOGRAF", href: "/cronograf" },
      { label: "Arhivă filme", href: "/filme" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-soft/70">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-12 px-4 py-16 sm:px-8 lg:flex-row lg:justify-between">
        <div className="max-w-md space-y-6">
          <span className="inline-block rounded-full border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            OWH STUDIO
          </span>
          <p className="text-base text-white/70">
            Studio de film independent din Chișinău specializat în crearea de povești cinematografice
            care schimbă conversațiile din societate.
          </p>
          <div className="flex gap-4 text-sm text-white/40">
            <span>© {new Date().getFullYear()} OWH STUDIO</span>
            <span>Toate drepturile rezervate.</span>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-1 gap-10 sm:grid-cols-2">
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/60">
                {column.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Contact direct
            </h3>
            <div className="mt-4 space-y-3 text-sm text-white/60">
              <a href="mailto:hello@owh.studio" className="transition hover:text-white">
                hello@owh.studio
              </a>
              <a href="tel:+37360123456" className="transition hover:text-white">
                +373 60 123 456
              </a>
              <p className="text-white/40">
                Str. București 68, Chișinău
                <br />
                Moldova
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
