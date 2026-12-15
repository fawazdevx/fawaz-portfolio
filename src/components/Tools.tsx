import { skillCategories } from "@/data/portfolio";
import Section from "./Section";

export default function Tools() {
  return (
    <Section
      id="tools"
      index="04"
      label="Tools"
      title={
        <>
          The stack I <span className="accent">reach for.</span>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((c) => (
          <div key={c.title} className="panel panel-hover p-6" data-layer={c.title}>
            <p className="font-semibold">{c.title}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {c.skills.map((s) => (
                <span key={s} className={`chip ${c.accent === "cyan" ? "!bg-orchid/10 !text-[#f0abfc]" : ""}`}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
