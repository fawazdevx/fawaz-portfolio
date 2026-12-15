"use client";

import { useEffect, useState } from "react";
import { builtOn, profile, projects } from "@/data/portfolio";

const steps = ["Initialising…", "Loading fonts…", `Placing ${projects.length} projects…`, "Opening workspace…"];
const STEP_MS = 350;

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
    const end = steps.length * STEP_MS + 250;
    const finish = () => {
      setDone(true);
      window.dispatchEvent(new Event("splash:done"));
    };
    timers.push(setTimeout(() => (document.fonts?.ready ?? Promise.resolve()).then(finish), end));
    timers.push(setTimeout(() => setGone(true), end + 700));
    return () => timers.forEach(clearTimeout);
  }, []);

  if (gone) return null;

  return (
    <div className="loader" data-done={done} aria-hidden>
      <div className="splash panel w-[min(90vw,380px)] p-6">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet to-orchid text-lg font-bold shadow-[0_0_40px_-6px_rgb(168_85_247)]">
            F
          </span>
          <div>
            <p className="font-semibold tracking-wide">{profile.name.toUpperCase()}</p>
            <p className="font-mono text-xs text-mist">Portfolio {new Date().getFullYear()}</p>
          </div>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-fg/85">
          Backends, smart contracts and dApps that ship.
        </p>
        <p className="mt-3 text-xs leading-relaxed text-mist">
          <b className="font-semibold text-lilac">Built on:</b> {builtOn.join(", ")}
        </p>
        <div className="mt-6 h-[3px] w-full overflow-hidden rounded-full bg-white/5">
          <div className="loader-bar" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-mist">
          <span>{steps[step]}</span>
          <span>{Math.round(((step + 1) / steps.length) * 100)}%</span>
        </div>
      </div>
    </div>
  );
}
