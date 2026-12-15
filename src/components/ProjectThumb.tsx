import Image from "next/image";
import type { Project } from "@/data/portfolio";

/** Screenshot when the project has one, otherwise a generated flow card. */
export default function ProjectThumb({
  project,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority,
}: {
  project: Project;
  sizes?: string;
  priority?: boolean;
}) {
  const p = project.preview;
  if ("image" in p) {
    return (
      <Image
        src={p.image}
        alt={p.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-top"
      />
    );
  }
  // Keep generated cards inside the violet–magenta range of the palette.
  const hue = 255 + (p.hue % 70);
  return (
    <div
      className="absolute inset-0 flex flex-col items-start justify-center gap-4 p-5 pt-12"
      style={{
        background: `radial-gradient(120% 90% at 100% 0%, hsl(${hue} 80% 55% / 0.35), transparent 60%), linear-gradient(160deg, #1a1030, #0d0817)`,
      }}
      role="img"
      aria-label={`${project.name}: ${p.flow.join(" to ")}`}
    >
      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] sm:text-xs">
        {p.flow.map((step, i) => (
          <span key={step} className="flex items-center gap-2">
            <span
              className="rounded-md border px-2 py-1"
              style={{ borderColor: `hsl(${hue} 80% 70% / 0.35)`, background: `hsl(${hue} 80% 60% / 0.1)` }}
            >
              {step}
            </span>
            {i < p.flow.length - 1 && <span className="text-lilac/60">→</span>}
          </span>
        ))}
      </div>
      <span className="font-mono text-[11px] text-mist">{project.stack.slice(0, 3).join(" · ")}</span>
    </div>
  );
}
