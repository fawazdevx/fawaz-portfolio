"use client";

import { useEffect, useState } from "react";
import { Menu, SquareTerminal, X } from "lucide-react";
import { profile } from "@/data/portfolio";
import { callHref, navLinks as links } from "@/lib/site";

export default function Nav({ onTerminal }: { onTerminal: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3">
      <nav
        className={`wrap flex items-center justify-between gap-4 rounded-full border px-3 py-2 transition-all sm:px-4 ${
          scrolled || open
            ? "border-[var(--line)] bg-ink/75 shadow-[0_10px_40px_-20px_rgb(139_92_246/0.6)] backdrop-blur-xl"
            : "border-transparent"
        }`}
        aria-label="Main"
      >
        <a href="#top" className="flex items-center gap-2.5 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet to-orchid text-sm font-bold text-white">
            F
          </span>
          <span className="hidden sm:inline">
            {profile.name}
            <span className="font-mono text-xs text-mist"> /dev</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(([label, href], i) => (
            <li key={href}>
              <a href={href} className="rounded-full px-3 py-2 text-sm text-mist hover:bg-white/5 hover:text-fg">
                <span className="font-mono text-[10px] text-violet">0{i + 1}</span> {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onTerminal}
            aria-label="Open terminal"
            title="Open terminal"
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-lilac hover:border-violet hover:text-white"
          >
            <SquareTerminal size={18} />
          </button>
          <a href={callHref} className="btn btn-primary !px-4 !py-2.5 text-sm">
            Book a call
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="wrap panel mt-2 grid gap-1 p-2 lg:hidden">
          {links.map(([label, href], i) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-white/5"
              >
                <span className="font-mono text-xs text-violet">0{i + 1}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
