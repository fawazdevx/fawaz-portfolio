"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { type Project, projects } from "@/data/portfolio";
import { profile } from "@/data/portfolio";
import Section from "./Section";
import ProjectThumb from "./ProjectThumb";
import ProjectLinks from "./ProjectLinks";
import Window from "./Window";

const filters = ["All", "Web3", "AI", "Backend", "Security", "Game Dev", "Mobile"] as const;

export default function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const shown = filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <Section
      id="work"
      index="02"
      label="Work"
      title={
        <>
          Selected <span className="accent">work.</span>
        </>
      }
      intro="Contracts, backends and full products. Open any card for the details."
    >
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects" data-layer="Filters">
        {filters.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.tags.includes(f)).length;
          return (
            <button key={f} className="tab" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f} <span className="font-mono text-xs opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => {
          const n = projects.indexOf(p) + 1;
          return (
            <li key={p.name} data-layer={p.name}>
              <button
                onClick={() => setOpen(p)}
                className="panel panel-hover group block h-full w-full overflow-hidden text-left"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--line)]">
                  <div className="absolute inset-0 transition duration-500 group-hover:scale-[1.03]">
                    <ProjectThumb project={p} />
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-ink/75 px-2.5 py-1 font-mono text-[11px] backdrop-blur">
                    {String(n).padStart(2, "0")}
                  </span>
                  {p.featured && (
                    <span className="absolute right-3 top-3 rounded-full bg-violet/80 px-2.5 py-1 text-[11px] font-medium">
                      Featured
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold">{p.name}</h3>
                    <ArrowUpRight size={18} className="mt-1 text-mist transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lilac" />
                  </div>
                  <p className="mt-1 text-xs text-lilac">{p.tags.join(" · ")}</p>
                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-mist">{p.blurb}</p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 flex flex-wrap justify-center gap-3" data-layer="Links">
        <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          All repositories on GitHub <ArrowUpRight size={15} />
        </a>
        <a href="#contact" className="btn btn-primary">Start a similar project</a>
      </div>

      {open && (
        <Window title={`${open.name} — project`} onClose={() => setOpen(null)} wide>
          <div className="grid gap-7 md:grid-cols-[1.2fr_1fr]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[var(--line)]">
              <ProjectThumb project={open} sizes="(min-width: 768px) 560px, 90vw" />
            </div>
            <div className="space-y-4">
              <div>
                <p className="eyebrow">{open.tags.join(" · ")}</p>
                <h3 className="mt-2 text-3xl font-semibold">{open.name}</h3>
              </div>
              <p className="leading-relaxed text-mist">{open.blurb}</p>
              <p className="text-sm leading-relaxed">{open.impact}</p>
              <div className="flex flex-wrap gap-1.5">
                {open.stack.map((s) => (
                  <span key={s} className="chip !text-xs">{s}</span>
                ))}
              </div>
              {open.notice && <p className="text-xs text-orchid">{open.notice}</p>}
              <ProjectLinks project={open} />
            </div>
          </div>
        </Window>
      )}
    </Section>
  );
}
