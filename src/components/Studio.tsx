"use client";

import { useState } from "react";
import { Layers, Maximize2, ZoomIn } from "lucide-react";
import { projects } from "@/data/portfolio";
import Section from "./Section";
import ProjectThumb from "./ProjectThumb";
import ProjectLinks from "./ProjectLinks";

export default function Studio() {
  const [active, setActive] = useState(0);
  const [fit, setFit] = useState(false);
  const p = projects[active];

  return (
    <Section
      id="studio"
      index="01"
      label="Studio"
      title={
        <>
          Every project, <span className="accent">one workspace.</span>
        </>
      }
      intro="Pick a layer to preview it on the canvas and read its properties."
    >
      <div className="panel grid grid-cols-1 overflow-hidden lg:grid-cols-[230px_minmax(0,1fr)_290px]">
        {/* Layers */}
        <div data-layer="Layers panel" className="min-w-0 border-b border-[var(--line)] lg:border-b-0 lg:border-r">
          <p className="flex items-center gap-2 border-b border-[var(--line)] px-4 py-3 font-mono text-xs text-mist">
            <Layers size={14} /> Layers · {projects.length}
          </p>
          <ul className="flex gap-1 overflow-x-auto p-2 lg:max-h-[520px] lg:flex-col lg:overflow-y-auto" role="listbox" aria-label="Projects">
            {projects.map((proj, i) => (
              <li key={proj.name} className="shrink-0">
                <button
                  role="option"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm ${
                    i === active ? "bg-violet/20 text-white" : "text-mist hover:bg-white/5 hover:text-fg"
                  }`}
                >
                  <span className="font-mono text-[10px] text-violet">{String(i + 1).padStart(2, "0")}</span>
                  <span className="truncate">{proj.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Canvas */}
        <div data-layer="Canvas" className="flex min-w-0 flex-col">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-2.5 font-mono text-xs text-mist">
            <span className="truncate">{p.name.toLowerCase().replace(/\s+/g, "-")}.frame</span>
            <div className="flex gap-1">
              <button
                aria-pressed={!fit}
                onClick={() => setFit(false)}
                className={`flex items-center gap-1 rounded-md px-2 py-1 ${!fit ? "bg-white/10 text-fg" : "hover:text-fg"}`}
              >
                <ZoomIn size={12} /> 100%
              </button>
              <button
                aria-pressed={fit}
                onClick={() => setFit(true)}
                className={`flex items-center gap-1 rounded-md px-2 py-1 ${fit ? "bg-white/10 text-fg" : "hover:text-fg"}`}
              >
                <Maximize2 size={12} /> Fit
              </button>
            </div>
          </div>
          <div className="canvas-dots flex flex-1 items-center justify-center p-5 sm:p-8">
            <div
              key={p.name}
              className={`relative w-full overflow-hidden rounded-xl border border-[var(--line-strong)] shadow-[0_30px_80px_-30px_rgb(139_92_246/0.7)] transition-all duration-300 ${
                fit ? "max-w-md" : "max-w-none"
              } aspect-[16/10] [&_img]:!object-cover`}
            >
              <ProjectThumb project={p} sizes="(min-width: 1024px) 600px, 90vw" />
            </div>
          </div>
        </div>

        {/* Properties */}
        <div data-layer="Properties" className="min-w-0 border-t border-[var(--line)] lg:border-l lg:border-t-0">
          <p className="border-b border-[var(--line)] px-4 py-3 font-mono text-xs text-mist">Properties</p>
          <div className="space-y-5 p-5">
            <div>
              <p className="eyebrow !text-mist">Name</p>
              <p className="mt-1 text-xl font-semibold">{p.name}</p>
            </div>
            <p className="text-sm leading-relaxed text-mist">{p.blurb}</p>
            <div>
              <p className="eyebrow !text-mist">Impact</p>
              <p className="mt-1 text-sm leading-relaxed">{p.impact}</p>
            </div>
            <div>
              <p className="eyebrow !text-mist">Stack</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="chip !text-xs">{s}</span>
                ))}
              </div>
            </div>
            {p.notice && <p className="text-xs text-orchid">{p.notice}</p>}
            <ProjectLinks project={p} compact />
          </div>
        </div>
      </div>
    </Section>
  );
}
