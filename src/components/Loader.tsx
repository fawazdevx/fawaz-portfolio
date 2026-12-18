"use client";

import { useEffect, useState } from "react";
import { builtOn, profile, projects } from "@/data/portfolio";

const steps = ["Initialising…", "Loading fonts…", `Placing ${projects.length} projects…`, "Opening workspace…"];
const STEP_MS = 420;

/**
 * Splash card shown before the build tour on a first visit. It is rendered on
 * the server and only visible while <html> has the tour-pending class, so it
 * paints immediately and never flashes on return visits.
 */
export default function Loader() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!document.documentElement.classList.contains("tour-pending")) {
      setGone(true);
      return;
    }
    const timers = steps.map((_, i) => setTimeout(() => setStep(i), i * STEP_MS));
    const end = steps.length * STEP_MS + 350;
    const finish = () => {
      setDone(true);
      window.dispatchEvent(new Event("splash:done"));
    };
    timers.push(setTimeout(() => (document.fonts?.ready ?? Promise.resolve()).then(finish), end));
    timers.push(setTimeout(() => setGone(true), end + 800));
    return () => timers.forEach(clearTimeout);
  }, []);

  if (gone) return null;

  const [first, ...rest] = profile.name.toUpperCase().split(" ");
  const year = new Date().getFullYear();

  return (
    <div className="loader" data-done={done} aria-hidden>
      {/* a lone agent picking the brand colour */}
      <div className="splash-picker">
        <span className="splash-dot" />
        <span className="splash-hex">#8B5CF6</span>
      </div>

      <div className="splash">
        {/* left: info panel */}
        <div className="splash-info">
          <div className="flex items-center gap-3">
            <span className="splash-tile h-11 w-11 text-base">F</span>
            <div>
              <p className="text-[15px] font-bold tracking-wide">{profile.name.toUpperCase()}</p>
              <p className="text-xs text-mist">Portfolio {year}</p>
            </div>
          </div>

          <div className="my-auto py-8">
            <p className="font-serif text-[1.55rem] italic leading-tight text-fg sm:text-[1.7rem]">
              Backends, smart contracts and dApps that ship.
            </p>
            <p className="mt-4 text-[11px] leading-relaxed text-mist">
              <b className="font-semibold text-fg/85">Built on:</b> {builtOn.join(", ")}
              <br />
              <b className="font-semibold text-fg/85">Shipped:</b> {projects.map((p) => p.name).join(", ")}
            </p>
          </div>

          <div>
            <p className="text-[11px] text-mist">
              © {year} {profile.fullName}. All rights reserved.
            </p>
            <p className="mt-2 text-xs font-semibold text-fg/90">{steps[step]}</p>
          </div>
        </div>

        {/* right: artwork */}
        <div className="splash-art">
          <span className="splash-glow" />
          <span className="splash-screen" />
          <div className="relative z-10 flex items-center gap-4">
            <span className="splash-tile splash-tile-lg">F</span>
            <span className="text-[2.1rem] font-extrabold uppercase leading-[0.9] tracking-tight text-white sm:text-[2.6rem]">
              {first}
              <br />
              {rest.join(" ")}
            </span>
          </div>
        </div>

        <span className="splash-bar" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
      </div>
    </div>
  );
}
