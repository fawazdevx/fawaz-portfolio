"use client";

import { useState } from "react";
import {
  Activity,
  BookOpen,
  Download,
  FileText,
  Folder,
  Layers3,
  Mail,
  MessageSquareQuote,
  Route,
  SquareTerminal,
  type LucideIcon,
} from "lucide-react";
import { about, processSteps, profile, services, stats } from "@/data/portfolio";
import { callHref } from "@/lib/site";
import Section from "./Section";
import Window from "./Window";
import { openTerminal } from "@/lib/events";

type Tile = {
  id: string;
  label: string;
  icon: LucideIcon;
  hint: string;
  wide?: boolean;
  action?: () => void;
};

export default function Folders({
  caseStudy,
  activity,
}: {
  caseStudy: React.ReactNode;
  activity: React.ReactNode;
}) {
  const [open, setOpen] = useState<string | null>(null);

  const tiles: Tile[] = [
    { id: "resume", label: "Resume", icon: FileText, hint: "CV & quick facts" },
    { id: "services", label: "Services", icon: Layers3, hint: "What I can build" },
    { id: "process", label: "Process", icon: Route, hint: "How we'll work" },
    { id: "case", label: "Case study", icon: BookOpen, hint: "Inside Nexora", wide: true },
    { id: "activity", label: "Activity", icon: Activity, hint: "Live from GitHub" },
    {
      id: "reviews",
      label: "Reviews",
      icon: MessageSquareQuote,
      hint: "Kind words",
      action: () => document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" }),
    },
    { id: "play", label: "Play", icon: SquareTerminal, hint: "Portfolio terminal", action: openTerminal },
    {
      id: "contact",
      label: "Contact",
      icon: Mail,
      hint: "Send a message",
      action: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }),
    },
  ];

  const current = tiles.find((t) => t.id === open);

  return (
    <Section
      id="folders"
      index="05"
      label="Folders"
      title={
        <>
          Everything else, <span className="accent">filed neatly.</span>
        </>
      }
      intro="Double-click energy, single-click effort. Each folder opens a window."
    >
      <div className="canvas-dots rounded-[1.5rem] border border-[var(--line)] p-4 sm:p-8">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {tiles.map((t) => (
            <li key={t.id} data-layer={`${t.label} folder`}>
              <button
                onClick={() => (t.action ? t.action() : setOpen(t.id))}
                className="group flex w-full flex-col items-center gap-3 rounded-2xl p-4 text-center hover:bg-violet/10 focus-visible:bg-violet/10"
              >
                <span className="relative grid h-20 w-24 place-items-center">
                  <Folder
                    size={88}
                    strokeWidth={1}
                    className="absolute fill-violet/25 text-violet transition group-hover:-translate-y-1 group-hover:fill-violet/40"
                  />
                  <t.icon size={22} className="relative mt-3 text-lilac transition group-hover:-translate-y-1" />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{t.label}</span>
                  <span className="block text-xs text-mist">{t.hint}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {current && (
        <Window title={`${current.label.toLowerCase()}`} onClose={() => setOpen(null)} wide={current.wide}>
          {open === "resume" && (
            <div>
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet to-orchid text-lg font-bold">
                  FO
                </span>
                <div>
                  <p className="text-xl font-semibold">{profile.fullName}</p>
                  <p className="text-sm text-mist">{profile.roles.join(" · ")}</p>
                </div>
              </div>
              <p className="mt-5 leading-relaxed text-mist">{about.summary}</p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-xl border border-[var(--line)] bg-ink/40 p-4">
                    <p className="text-2xl font-semibold">{s.value}</p>
                    <p className="text-xs text-mist">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <Download size={16} /> Download PDF
                </a>
                <a href={`mailto:${profile.email}`} className="btn btn-ghost">
                  <Mail size={16} /> Email me
                </a>
              </div>
            </div>
          )}

          {open === "services" && (
            <div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {services.map((s) => (
                  <li key={s.title} className="rounded-xl border border-[var(--line)] bg-ink/40 p-4">
                    <p className="font-semibold">{s.title}</p>
                    <p className="mt-1 text-sm text-mist">{s.detail}</p>
                  </li>
                ))}
              </ul>
              <a href={callHref} className="btn btn-primary mt-6">Discuss a project</a>
            </div>
          )}

          {open === "process" && (
            <ol className="space-y-3">
              {processSteps.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded-xl border border-[var(--line)] bg-ink/40 p-4">
                  <span className="accent text-3xl leading-none">0{i + 1}</span>
                  <span>
                    <span className="block font-semibold">{s.title}</span>
                    <span className="block text-sm text-mist">{s.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          )}

          {open === "case" && caseStudy}
          {open === "activity" && activity}
        </Window>
      )}
    </Section>
  );
}
