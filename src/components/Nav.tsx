"use client";

import { useEffect, useState } from "react";
import { CalendarDays, SquareTerminal } from "lucide-react";
import { profile } from "@/data/portfolio";
import { callHref } from "@/lib/site";

export default function Nav({ onTerminal }: { onTerminal: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div className="prog" style={{ transform: `scaleX(${progress})` }} aria-hidden />
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-3 pt-3 sm:px-5">
        <a href="#top" className="glass-pill pointer-events-auto flex items-center gap-2.5 py-1.5 pl-1.5 pr-4 text-sm font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-violet to-orchid text-xs font-bold text-white">
            F
          </span>
          {profile.name}
          <span className="hidden font-mono text-xs text-mist sm:inline">/dev</span>
        </a>
        <div className="pointer-events-auto flex items-center gap-2">
          <button onClick={onTerminal} aria-label="Open terminal" title="Open terminal" className="glass-pill grid h-10 w-10 place-items-center text-lilac hover:text-white">
            <SquareTerminal size={17} />
          </button>
          <a href={callHref} className="glass-pill flex items-center gap-2 px-4 py-2.5 text-sm font-medium hover:border-violet">
            <CalendarDays size={16} className="text-lilac" /> Book a call
          </a>
        </div>
      </header>
    </>
  );
}
