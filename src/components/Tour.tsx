"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward, X } from "lucide-react";

/**
 * Build tour: on a first visit, agent cursors reveal the page layer by layer
 * (every element marked with data-layer) and walk through each section.
 * Any scroll, swipe, click or key press hands control back to the visitor.
 */

const AGENTS = [
  { name: "Architect", color: "#a78bfa" },
  { name: "Backend", color: "#e879f9" },
  { name: "Contracts", color: "#f472b6" },
  { name: "Frontend", color: "#818cf8" },
  { name: "QA", color: "#5eead4" },
];
const SPEEDS = [1, 1.5, 2, 3];
const SEEN_KEY = "toured";

type Phase = "idle" | "init" | "touring" | "paused" | "manual" | "completed";
type Scene = { el: HTMLElement; name: string; layers: HTMLElement[] };

const CANCEL = Symbol("cancel");

function scenes(): Scene[] {
  return Array.from(document.querySelectorAll<HTMLElement>("main section[id]"))
    .map((el) => ({
      el,
      name: el.dataset.scene ?? el.id.charAt(0).toUpperCase() + el.id.slice(1),
      layers: Array.from(el.querySelectorAll<HTMLElement>("[data-layer]")),
    }))
    .filter((s) => s.layers.length > 0);
}

export default function Tour() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [shown, setShown] = useState(0);
  const [total, setTotal] = useState(0);
  const [sceneName, setSceneName] = useState("Hero");
  const [speedIdx, setSpeedIdx] = useState(0);

  const cursors = useRef<(HTMLDivElement | null)[]>([]);
  const boxes = useRef<(HTMLDivElement | null)[]>([]);
  const ctl = useRef({ gen: 0, paused: false, resume: null as null | (() => void), speed: 1, scene: 0, list: [] as Scene[] });
  const phaseRef = useRef<Phase>("idle");

  const go = useCallback((p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  }, []);

  /* ---------- timing helpers (respect pause, speed and cancellation) ---------- */
  const sleep = useCallback(async (ms: number) => {
    const c = ctl.current;
    const gen = c.gen;
    let left = ms;
    while (left > 0) {
      if (c.gen !== gen) throw CANCEL;
      if (c.paused) {
        await new Promise<void>((r) => (c.resume = r));
        continue;
      }
      const step = Math.min(40, left / c.speed);
      await new Promise((r) => setTimeout(r, step));
      left -= step * c.speed;
    }
    if (c.gen !== gen) throw CANCEL;
  }, []);

  /* ---------- overlay drawing ---------- */
  const moveCursor = (i: number, x: number, y: number, instant = false) => {
    const el = cursors.current[i];
    if (!el) return;
    el.style.transition = instant ? "none" : "";
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    el.style.opacity = "1";
  };
  const hideOverlay = () => {
    cursors.current.forEach((c) => c && (c.style.opacity = "0"));
    boxes.current.forEach((b) => b && (b.style.opacity = "0"));
  };
  const showBox = (i: number, el: HTMLElement) => {
    const box = boxes.current[i];
    if (!box) return;
    const r = el.getBoundingClientRect();
    box.style.left = `${r.left - 4}px`;
    box.style.top = `${r.top - 4}px`;
    box.style.width = `${r.width + 8}px`;
    box.style.height = `${r.height + 8}px`;
    box.style.opacity = "1";
    const [name, meta] = box.querySelectorAll("b, em");
    name.textContent = el.dataset.layer || "Layer";
    meta.textContent = `x ${Math.round(r.left + window.scrollX)} · y ${Math.round(r.top + window.scrollY)}  ${Math.round(r.width)} × ${Math.round(r.height)}`;
  };
  const hideBox = (i: number) => {
    const box = boxes.current[i];
    if (box) box.style.opacity = "0";
  };

  const reveal = (el: HTMLElement) => {
    if (el.classList.contains("lyr-in")) return;
    el.classList.add("lyr-in");
    setShown((n) => n + 1);
  };

  /* ---------- scrolling ---------- */
  const scrollTo = async (top: number) => {
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    await sleep(650);
  };
  const ensureVisible = async (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.top > vh * 0.82 || r.bottom < 80) await scrollTo(window.scrollY + r.top - vh * 0.3);
  };

  /* ---------- the tour ---------- */
  const agentWork = useCallback(
    async (i: number, queue: HTMLElement[]) => {
      while (queue.length) {
        const el = queue.shift()!;
        await ensureVisible(el);
        const r = el.getBoundingClientRect();
        const x = r.left + Math.min(r.width * (0.25 + Math.random() * 0.5), 360);
        const y = r.top + Math.min(r.height * 0.55, 60);
        moveCursor(i, x, y);
        await sleep(520);
        showBox(i, el);
        await sleep(170);
        reveal(el);
        await sleep(430);
        hideBox(i);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sleep],
  );

  const playFrom = useCallback(
    async (start: number) => {
      const c = ctl.current;
      const gen = ++c.gen;
      c.paused = false;
      try {
        for (let s = start; s < c.list.length; s++) {
          c.scene = s;
          const scene = c.list[s];
          setSceneName(scene.name);
          await scrollTo(scene.el.getBoundingClientRect().top + window.scrollY - 90);
          const queue = [...scene.layers];
          const crew = Math.min(AGENTS.length, queue.length);
          await Promise.all(
            Array.from({ length: crew }, (_, i) => sleep(i * 140).then(() => agentWork(i, queue))),
          );
          await sleep(900);
        }
        if (c.gen !== gen) return;
        finish("completed");
      } catch (e) {
        if (e !== CANCEL) throw e;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [agentWork, sleep],
  );

  const revealAll = () => {
    document.querySelectorAll<HTMLElement>("[data-layer]").forEach((el) => el.classList.add("lyr-in"));
    document.documentElement.classList.remove("tour-pending");
    setShown(ctl.current.list.reduce((n, s) => n + s.layers.length, 0));
  };

  const cancel = () => {
    const c = ctl.current;
    c.gen++;
    c.paused = false;
    c.resume?.();
    c.resume = null;
    hideOverlay();
  };

  const finish = useCallback(
    (how: "completed" | "idle") => {
      cancel();
      revealAll();
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      go(how);
      if (how === "completed") setTimeout(() => phaseRef.current === "completed" && go("idle"), 5000);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [go],
  );

  const begin = useCallback(async () => {
    const c = ctl.current;
    c.list = scenes();
    setTotal(c.list.reduce((n, s) => n + s.layers.length, 0));
    setShown(document.querySelectorAll("[data-layer].lyr-in").length);
    go("init");
    // agents fly in from the screen edges
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    AGENTS.forEach((_, i) => {
      const edge = i % 4;
      const x = edge === 0 ? -40 : edge === 1 ? vw + 40 : Math.random() * vw;
      const y = edge === 2 ? -40 : edge === 3 ? vh + 40 : Math.random() * vh;
      moveCursor(i, x, y, true);
    });
    requestAnimationFrame(() =>
      AGENTS.forEach((_, i) => moveCursor(i, vw * (0.3 + Math.random() * 0.4), vh * (0.3 + Math.random() * 0.3))),
    );
    const gen = ++c.gen;
    try {
      await sleep(800);
    } catch {
      return;
    }
    if (c.gen !== gen) return;
    go("touring");
    playFrom(0);
  }, [go, playFrom, sleep]);

  /* ---------- lifecycle ---------- */
  useEffect(() => {
    (window as unknown as { __tourStarted?: boolean }).__tourStarted = true;
    const pending = document.documentElement.classList.contains("tour-pending");
    const onSplash = () => begin();
    const onStart = () => {
      cancel();
      document.querySelectorAll<HTMLElement>("[data-layer]").forEach((el) => el.classList.remove("lyr-in"));
      document.documentElement.classList.add("tour-pending");
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      begin();
    };
    if (pending) window.addEventListener("splash:done", onSplash, { once: true });
    window.addEventListener("tour:start", onStart);
    return () => {
      window.removeEventListener("splash:done", onSplash);
      window.removeEventListener("tour:start", onStart);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Visitor takes over: scroll wheel, touch, click or key outside the tour bar.
  useEffect(() => {
    const active = () => ["init", "touring", "paused"].includes(phaseRef.current);
    const takeOver = (e: Event) => {
      if (!active()) return;
      if (e.target instanceof Element && e.target.closest("[data-tour-ui]")) return;
      if (e instanceof KeyboardEvent && e.key === "Escape") return finish("idle");
      cancel();
      revealAll();
      go("manual");
    };
    const opts = { passive: true, capture: true } as const;
    window.addEventListener("wheel", takeOver, opts);
    window.addEventListener("touchstart", takeOver, opts);
    window.addEventListener("pointerdown", takeOver, opts);
    window.addEventListener("keydown", takeOver, { capture: true });
    return () => {
      window.removeEventListener("wheel", takeOver, opts);
      window.removeEventListener("touchstart", takeOver, opts);
      window.removeEventListener("pointerdown", takeOver, opts);
      window.removeEventListener("keydown", takeOver, { capture: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    ctl.current.speed = SPEEDS[speedIdx];
    document.documentElement.style.setProperty("--tour-speed", String(SPEEDS[speedIdx]));
  }, [speedIdx]);

  /* ---------- controls ---------- */
  const togglePause = () => {
    const c = ctl.current;
    if (phase === "manual" || phase === "completed") {
      go("touring");
      const nearest = Math.max(
        0,
        c.list.findIndex((s) => s.el.getBoundingClientRect().bottom > window.innerHeight * 0.4),
      );
      playFrom(phase === "completed" ? 0 : nearest);
      return;
    }
    if (c.paused) {
      c.paused = false;
      c.resume?.();
      c.resume = null;
      go("touring");
    } else {
      c.paused = true;
      go("paused");
    }
  };
  const jump = (dir: number) => {
    const c = ctl.current;
    const target = Math.min(c.list.length - 1, Math.max(0, c.scene + dir));
    cancel();
    c.list[c.scene]?.layers.forEach(reveal);
    go("touring");
    playFrom(target);
  };

  const visible = phase !== "idle";
  const playing = phase === "touring" || phase === "init";
  const label = { idle: "", init: "Initialising", touring: "Touring", paused: "Paused", manual: "Manual", completed: "Completed" }[phase];

  return (
    <>
      {/* agent cursors and selection boxes */}
      <div className="tour-layer" aria-hidden data-on={phase === "init" || phase === "touring" || phase === "paused"}>
        {AGENTS.map((a, i) => (
          <div key={a.name} className="tour-box" ref={(el) => void (boxes.current[i] = el)} style={{ ["--c" as string]: a.color }}>
            <span className="tour-tag">
              <b />
              <em />
            </span>
            <i /><i /><i /><i />
          </div>
        ))}
        {AGENTS.map((a, i) => (
          <div key={a.name} className="tour-cursor" ref={(el) => void (cursors.current[i] = el)} style={{ ["--c" as string]: a.color }}>
            <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden>
              <path d="M1.5 1.5 16 9.2l-6.6 1.6L6 17.6Z" fill="var(--c)" stroke="#0a0612" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
            <span>{a.name}</span>
          </div>
        ))}
      </div>

      {/* control bar */}
      <div className="tour-bar" data-tour-ui data-on={visible} role="region" aria-label="Build tour controls">
        <div className="hidden -space-x-1.5 sm:flex" aria-hidden>
          {AGENTS.map((a) => (
            <span key={a.name} className="tour-chip" style={{ background: a.color }}>
              {a.name[0]}
            </span>
          ))}
        </div>
        <div className="min-w-0 text-xs leading-tight">
          <span className="hidden sm:inline">
            <b className="font-semibold text-fg">{AGENTS.length}</b> <span className="text-mist">agents</span>
            <span className="mx-2 text-mist/40">|</span>
          </span>
          <b className="font-semibold text-fg">{shown}</b>
          <span className="text-mist"> / {total} layers</span>
          <span className="ml-2 text-lilac">{sceneName}</span>
          <span className="mt-1.5 block h-[3px] w-full overflow-hidden rounded-full bg-white/10 sm:w-40">
            <span
              className="block h-full rounded-full bg-gradient-to-r from-violet to-orchid transition-[width] duration-300"
              style={{ width: `${total ? (shown / total) * 100 : 0}%` }}
            />
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button className="tour-btn" onClick={() => jump(-1)} aria-label="Previous section" disabled={phase === "init"}>
            <SkipBack size={14} />
          </button>
          <button className="tour-btn !bg-violet/25" onClick={togglePause} aria-label={playing ? "Pause tour" : phase === "completed" ? "Replay tour" : "Play tour"}>
            {playing ? <Pause size={14} /> : phase === "completed" ? <RotateCcw size={14} /> : <Play size={14} />}
          </button>
          <button className="tour-btn" onClick={() => jump(1)} aria-label="Next section" disabled={phase === "init"}>
            <SkipForward size={14} />
          </button>
          <span className="tour-pill" data-s={phase}>{label}</span>
          <button className="tour-btn w-auto px-2 font-mono text-[11px]" onClick={() => setSpeedIdx((s) => (s + 1) % SPEEDS.length)} aria-label="Change tour speed">
            {SPEEDS[speedIdx]}×
          </button>
          <button className="tour-btn" onClick={() => finish("idle")} aria-label="Exit tour">
            <X size={14} />
          </button>
        </div>
      </div>
    </>
  );
}
