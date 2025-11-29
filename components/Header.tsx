"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import clsx from "clsx";

const menuItems = [
  { label: "Filme", href: "/filme" },
  { label: "Producție video", href: "/productie-video" },
  { label: "Emisiuni", href: "/emisiuni" },
  { label: "Rental", href: "/rental" },
  { label: "Bilete", href: "/bilete" },
  { label: "Despre", href: "/despre" },
  { label: "Contacte", href: "/contacte" },
  { label: "CRONOGRAF", href: "/cronograf" }
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        isScrolled ? "backdrop bg-ink-soft/80 shadow-lg shadow-black/10" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-4 py-4 sm:px-8">
        <Link
          href="/"
          className="rounded-full border border-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/80 transition hover:border-white/30 hover:text-white"
        >
          OWH STUDIO
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-white/70 lg:flex">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "relative transition duration-300 hover:text-white",
                pathname === item.href && "text-white"
              )}
            >
              {item.label}
              <span
                className={clsx(
                  "absolute -bottom-1 left-0 h-[2px] w-0 bg-primary transition-all duration-300",
                  pathname === item.href && "w-full"
                )}
              />
            </Link>
          ))}
          <Link
            href="/bilete"
            className="rounded-full border border-primary/50 bg-primary px-4 py-2 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(214,255,65,0.25)]"
          >
            Rezervă bilete
          </Link>
        </nav>
        <button
          type="button"
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/80 transition hover:border-white/30 hover:text-white lg:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Deschide meniul"
        >
          <div className="space-y-[6px]">
            <span
              className={clsx(
                "block h-[2px] w-5 origin-center bg-current transition-transform",
                isOpen && "translate-y-[8px] rotate-45"
              )}
            />
            <span
              className={clsx(
                "block h-[2px] w-5 bg-current transition-opacity",
                isOpen && "opacity-0"
              )}
            />
            <span
              className={clsx(
                "block h-[2px] w-5 origin-center bg-current transition-transform",
                isOpen && "-translate-y-[8px] -rotate-45"
              )}
            />
          </div>
        </button>
      </div>
      <div
        className={clsx(
          "lg:hidden",
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="mx-4 mb-4 rounded-3xl border border-white/10 bg-ink-soft/90 px-6 py-6 shadow-2xl sm:mx-8">
          <nav className="flex flex-col gap-4 text-lg font-medium text-white/80">
            {menuItems.map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center justify-between">
                <span>{item.label}</span>
                <span
                  className={clsx(
                    "h-2 w-2 rounded-full bg-white/0 transition",
                    pathname === item.href && "bg-primary"
                  )}
                />
              </Link>
            ))}
            <Link
              href="/bilete"
              className="mt-2 inline-flex items-center justify-center rounded-full border border-primary/60 bg-primary px-4 py-3 text-sm font-semibold text-ink"
            >
              Rezervă bilete
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
