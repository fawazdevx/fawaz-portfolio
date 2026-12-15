"use client";

import { useEffect, useState } from "react";
import { projects } from "@/data/portfolio";

const steps = [
  "Initializing workspace…",
  "Loading fonts…",
  `Placing ${projects.length} projects…`,
  "Opening studio…",
];

/** Boot screen shown once per browser session. */
export default function Loader() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sessionStorage.getItem("booted") || reduce) {
      setDone(true);
      setGone(true);
      return;
    }
    const timers = steps.map((_, i) => setTimeout(() => setStep(i), i * 320));
    timers.push(
      setTimeout(() => {
        setDone(true);
        sessionStorage.setItem("booted", "1");
      }, steps.length * 320 + 200),
      setTimeout(() => setGone(true), steps.length * 320 + 800),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  if (gone) return null;

  return (
    <div className="loader" data-done={done} aria-hidden>
      <div className="w-64 text-center">
        <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet to-orchid text-xl font-bold shadow-[0_0_40px_-5px_rgb(168_85_247)]">
          F
        </div>
        <div className="h-[3px] w-full rounded-full bg-white/5">
          <div className="loader-bar" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
        </div>
        <p className="mt-4 font-mono text-xs text-mist">{steps[step]}</p>
      </div>
    </div>
  );
}
