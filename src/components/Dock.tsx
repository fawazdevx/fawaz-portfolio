"use client";

import { useEffect, useRef, useState } from "react";
import { Briefcase, CalendarDays, FolderOpen, Home, Layers, Play, SquareTerminal, User } from "lucide-react";
import { callHref } from "@/lib/site";
import { openTerminal, startTour } from "@/lib/events";

const items = [
  { label: "Home", href: "#top", Icon: Home },
  { label: "Studio", href: "#studio", Icon: Layers },
  { label: "Work", href: "#work", Icon: Briefcase },
  { label: "About", href: "#about", Icon: User },
  { label: "Folders", href: "#folders", Icon: FolderOpen },
];

/** Workspace toolbar pinned to the bottom of the screen. */
export default function Dock() {
  const [active, setActive] = useState("#top");
  const refs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [ind, setInd] = useState({ x: 0, w: 0 });

  useEffect(() => {
    const ids = items.map((i) => i.href.slice(1)).concat("tools", "reviews", "contact");
    const owner: Record<string, string> = { tools: "#about", reviews: "#folders", contact: "#folders" };
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(owner[hit.target.id] ?? `#${hit.target.id}`);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = refs.current[active];
    if (el) setInd({ x: el.offsetLeft, w: el.offsetWidth });
  }, [active]);

  return (
    <nav className="dock" aria-label="Sections" data-tour-ui>
      <span className="dock-ind" style={{ transform: `translateX(${ind.x}px)`, width: ind.w }} aria-hidden />
      {items.map(({ label, href, Icon }) => (
        <a
          key={href}
          href={href}
          ref={(el) => void (refs.current[href] = el)}
          aria-current={active === href ? "true" : undefined}
          className="dock-item"
        >
          <Icon size={17} />
          <span>{label}</span>
        </a>
      ))}
      <span className="mx-1 w-px self-stretch bg-white/10" aria-hidden />
      <button className="dock-item" onClick={openTerminal} title="Open terminal">
        <SquareTerminal size={17} />
        <span>Play</span>
      </button>
      <button className="dock-item" onClick={startTour} title="Replay the build tour">
        <Play size={17} />
        <span>Tour</span>
      </button>
      <a className="dock-item" href={callHref}>
        <CalendarDays size={17} />
        <span>Book</span>
      </a>
    </nav>
  );
}
