import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center text-white">
      <span className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/40">
        404
      </span>
      <h1 className="text-4xl font-semibold">Pagina nu a fost găsită</h1>
      <p className="max-w-md text-sm text-white/70">
        Verifică adresa sau explorează universul OWH STUDIO. Te invităm să revii în paginile principale.
      </p>
      <Link
        href="/"
        className="rounded-full border border-primary/60 bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink transition hover:-translate-y-1"
      >
        Înapoi la homepage
      </Link>
    </div>
  );
}
