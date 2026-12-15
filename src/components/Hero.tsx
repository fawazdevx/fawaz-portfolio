import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ArrowDown, MapPin } from "lucide-react";
import { builtOn, profile, projects, stats } from "@/data/portfolio";
import { callHref } from "@/lib/site";
import PlayCard from "./PlayCard";
import ProjectThumb from "./ProjectThumb";

const hasPortrait = fs.existsSync(path.join(process.cwd(), "public", profile.portrait));

export default function Hero() {
  const recent = projects.slice(0, 8);
  return (
    <section id="top" data-scene="Hero" className="relative pt-28 sm:pt-32">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          {profile.available && (
            <span className="chip" data-layer="Status badge">
              <span className="pulse-dot h-2 w-2 rounded-full bg-ok" />
              Open for projects
            </span>
          )}
          <p className="mt-6 text-lg text-mist" data-layer="Greeting" data-kind="text">
            Hi, I&apos;m <span className="font-semibold text-fg">{profile.name}</span> · Backend &amp; Web3 Developer
          </p>
          <h1 data-layer="Headline" data-kind="text" className="mt-3 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
            Turning hard problems into <span className="accent">software that ships.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist" data-layer="Intro" data-kind="text">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3" data-layer="Actions">
            <a href="#work" className="btn btn-primary">
              View my work <ArrowDown size={16} />
            </a>
            <a href={callHref} className="btn btn-ghost">
              Book a call
            </a>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4" data-layer="Stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-semibold">{s.value}</dd>
                <dd className="text-sm text-mist">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-x-6 bottom-0 top-10 rounded-[2rem] bg-gradient-to-br from-violet/50 via-violet-deep/30 to-orchid/30 blur-2xl" />
          <div data-layer="Portrait" className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[var(--line-strong)] bg-gradient-to-b from-panel-2 to-panel">
            <div className="canvas-dots absolute inset-0 opacity-60" />
            {hasPortrait ? (
              <Image
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover object-bottom"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center">
                <span className="accent text-[9rem] leading-none">FO</span>
              </div>
            )}
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-[var(--line)] bg-ink/70 px-4 py-3 backdrop-blur-md">
              <span className="flex items-center gap-2 text-sm">
                <MapPin size={15} className="text-lilac" /> {profile.location}
              </span>
              <span className="font-mono text-xs text-mist">@{profile.githubUser}</span>
            </div>
          </div>
          <div data-layer="Play card" className="relative -mt-8 flex justify-center px-6 lg:-ml-16 lg:justify-start">
            <PlayCard />
          </div>
        </div>
      </div>

      {/* Recent work strip */}
      <div className="wrap mt-16">
        <div className="mb-4 flex items-center justify-between">
          <p className="eyebrow">Recent {recent.length}</p>
          <a href="#work" className="text-sm text-mist hover:text-lilac">See all →</a>
        </div>
        <div className="marquee overflow-hidden" data-layer="Recent work">
          <div className="marquee-track">
            {[...recent, ...recent].map((p, i) => (
              <a
                key={`${p.name}-${i}`}
                href="#work"
                aria-hidden={i >= recent.length}
                tabIndex={i >= recent.length ? -1 : undefined}
                className="panel-hover relative block aspect-[16/10] w-64 shrink-0 overflow-hidden rounded-2xl border border-[var(--line)] sm:w-72"
              >
                <ProjectThumb project={p} sizes="288px" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent px-4 pb-3 pt-8 text-sm font-medium">
                  {p.name}
                </span>
              </a>
            ))}
          </div>
        </div>
        <div data-layer="Built on" className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-[var(--line)] py-5">
          <span className="eyebrow !text-mist">Built on</span>
          {builtOn.map((b) => (
            <span key={b} className="text-sm font-medium text-fg/70">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
