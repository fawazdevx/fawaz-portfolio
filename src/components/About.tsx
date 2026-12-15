import { Award, Briefcase } from "lucide-react";
import { about, buildLog, certifications, processSteps, profile } from "@/data/portfolio";
import Section from "./Section";

export default function About() {
  return (
    <Section
      id="about"
      index="03"
      label="About"
      title={
        <>
          Backend first, <span className="accent">security minded.</span>
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="panel p-6 sm:p-8" data-layer="Summary">
          <p className="text-lg leading-relaxed text-fg/90">{about.summary}</p>
          <p className="mt-4 text-sm text-mist">
            {profile.roles.join(" · ")} — based in {profile.location}.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {about.focus.map((f) => (
              <div key={f.title} className="rounded-xl border border-[var(--line)] bg-ink/40 p-4">
                <p className="font-semibold">{f.title}</p>
                <p className="mt-1 text-sm text-mist">{f.detail}</p>
                <p className="mt-3 font-mono text-[11px] text-lilac">{f.proof}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-[var(--line)] pt-6">
            <p className="eyebrow flex items-center gap-2">
              <Award size={14} /> Certifications
            </p>
            <ul className="mt-5 space-y-3">
              {certifications.map((c) => (
                <li key={c} className="flex gap-3 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orchid" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="panel p-6 sm:p-8" data-layer="Experience">
          <p className="eyebrow flex items-center gap-2">
            <Briefcase size={14} /> Experience
          </p>
          <ol className="mt-6 space-y-6 border-l border-violet/30 pl-6">
            {buildLog.map((e) => (
              <li key={e.title} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-violet shadow-[0_0_0_4px_rgb(139_92_246/0.2)]" />
                <p className="font-mono text-xs text-mist">{e.date}</p>
                <p className="mt-1 font-semibold">{e.title}</p>
                <p className="mt-1 text-sm text-mist">{e.detail}</p>
                <span className="chip mt-2 !py-0.5 !text-[11px]">{e.tag}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-6">
        <div className="panel p-6 sm:p-8" data-layer="Process">
          <p className="eyebrow">How I work</p>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-[var(--line)] bg-ink/40 p-4">
                <span className="font-mono text-xs text-violet">0{i + 1}</span>
                <p className="mt-2 font-semibold">{s.title}</p>
                <p className="mt-1 text-sm text-mist">{s.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
