"use client";

import { useEffect, useRef, useState } from "react";
import { profile, projects, skillCategories } from "@/data/portfolio";

type Line = { cmd?: string; out: string[] };

const banner = [
  "  ███████╗ █████╗ ██╗    ██╗ █████╗ ███████╗",
  "  ██╔════╝██╔══██╗██║    ██║██╔══██╗╚══███╔╝",
  "  █████╗  ███████║██║ █╗ ██║███████║  ███╔╝ ",
  "  ██╔══╝  ██╔══██║██║███╗██║██╔══██║ ███╔╝  ",
  "  ██║     ██║  ██║╚███╔███╔╝██║  ██║███████╗",
  "  ╚═╝     ╚═╝  ╚═╝ ╚══╝╚══╝ ╚═╝  ╚═╝╚══════╝",
  "",
  "  type 'help' to list commands. 'exit' to close.",
];

function run(input: string): {
  out: string[];
  close?: boolean;
  clear?: boolean;
} {
  const cmd = input.trim().toLowerCase();
  switch (cmd) {
    case "":
      return { out: [] };
    case "help":
      return {
        out: [
          "available commands:",
          "  whoami      → who is Fawaz",
          "  projects    → list shipped projects",
          "  skills      → tech stack",
          "  contact     → reach me",
          "  resume      → download CV",
          "  socials     → links",
          "  clear       → clear screen",
          "  exit        → close terminal",
        ],
      };
    case "whoami":
      return {
        out: [
          `${profile.fullName}`,
          `${profile.roles[0]} · ${profile.location}`,
          "",
          profile.tagline,
        ],
      };
    case "projects":
      return {
        out: projects.map(
          (p) => `  ◈ ${p.name.padEnd(20)} ${p.tags.join(", ")}`,
        ),
      };
    case "skills":
      return {
        out: skillCategories.flatMap((c) => [
          `  ${c.title}:`,
          `    ${c.skills.join(", ")}`,
        ]),
      };
    case "contact":
      return {
        out: [
          `  email    ${profile.email}`,
          `  github   ${profile.socials.github}`,
          `  linkedin ${profile.socials.linkedin}`,
        ],
      };
    case "socials":
      return {
        out: Object.entries(profile.socials).map(
          ([k, v]) => `  ${k.padEnd(10)} ${v}`,
        ),
      };
    case "resume":
      if (typeof window !== "undefined")
        window.open(profile.resumeUrl, "_blank");
      return { out: ["↓ opening resume..."] };
    case "clear":
      return { out: [], clear: true };
    case "exit":
      return { out: ["closing..."], close: true };
    default:
      return { out: [`command not found: ${cmd}. type 'help'.`] };
  }
}

export default function Terminal({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [history, setHistory] = useState<Line[]>([{ out: banner }]);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialog.current?.showModal();
    inputRef.current?.focus();
  }, []);
  useEffect(() => {
    if (bodyRef.current)
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [history]);
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = run(value);
    if (res.clear) {
      setHistory([]);
    } else {
      setHistory((h) => [...h, { cmd: value, out: res.out }]);
    }
    setValue("");
    if (res.close) onClose();
  }

  return (
    <dialog
      ref={dialog}
      aria-label="Portfolio terminal"
      onCancel={onClose}
      className="terminal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div>
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-rose-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-xs text-mist">
            fawaz@portfolio — zsh
          </span>
          <button
            aria-label="Close terminal"
            onClick={onClose}
            className="font-mono text-xs text-mist hover:text-white"
          >
            ✕
          </button>
        </div>

        <div
          ref={bodyRef}
          className="h-[60vh] overflow-y-auto p-4 font-mono text-[13px] leading-relaxed"
        >
          {history.map((line, i) => (
            <div key={i}>
              {line.cmd !== undefined && (
                <div className="text-fg/85">
                  <span className="text-orchid">➜</span>{" "}
                  <span className="text-lilac">~</span> {line.cmd}
                </div>
              )}
              {line.out.map((o, j) => (
                <div
                  key={j}
                  className="whitespace-pre-wrap break-words text-fg/85"
                >
                  {o}
                </div>
              ))}
            </div>
          ))}

          <form onSubmit={submit} className="mt-1 flex items-center gap-2">
            <span className="text-orchid">➜</span>
            <span className="text-lilac">~</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent text-fg caret-violet outline-none"
              aria-label="Terminal input"
            />
          </form>
        </div>
      </div>
    </dialog>
  );
}
