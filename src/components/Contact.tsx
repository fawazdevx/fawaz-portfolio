"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { profile } from "@/data/portfolio";
import { callHref } from "@/lib/site";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";

const interests = ["Backend / API", "Smart contracts", "Full-stack dApp", "AI agents", "Automation", "Security review"];

export const socials = [
  { label: "GitHub", href: profile.socials.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: LinkedinIcon },
  { label: "X", href: profile.socials.twitter, Icon: XIcon },
];

export default function Contact() {
  const [picked, setPicked] = useState<string[]>([]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const contact = String(data.get("contact") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Project enquiry${name ? ` from ${name}` : ""}`;
    const body = [
      `Name: ${name}`,
      contact && `Reply to: ${contact}`,
      picked.length > 0 && `Interested in: ${picked.join(", ")}`,
      "",
      message,
    ]
      .filter((l) => l !== false && l !== "")
      .join("\n");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="wrap py-20 sm:py-28">
      <div className="panel relative overflow-hidden p-6 sm:p-12">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet/30 blur-3xl" />
        <div className="relative grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="text-violet">06</span>
              <span className="h-px w-8 bg-violet/50" />
              Contact
            </p>
            <h2 data-layer="Heading" data-kind="text" className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              Let&apos;s build something that <span className="accent">ships.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg text-mist">
              Have a backend, contract or dApp in mind? Tell me about it and I&apos;ll reply within a day or two.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:max-w-sm" data-layer="Call to action">
              <a href={callHref} className="btn btn-primary justify-between">
                Book a call <ArrowUpRight size={16} />
              </a>
              <a href={`mailto:${profile.email}`} className="btn btn-ghost justify-between">
                <span className="flex items-center gap-2">
                  <Mail size={16} /> {profile.email}
                </span>
                <ArrowUpRight size={16} />
              </a>
            </div>
            <ul className="mt-8 flex gap-2" data-layer="Socials">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-mist hover:border-violet hover:text-fg"
                  >
                    <Icon size={17} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={submit} className="space-y-4" data-layer="Contact form">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm text-mist">Name</span>
                <input name="name" required className="field" placeholder="Your name" autoComplete="name" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm text-mist">Email or Telegram</span>
                <input name="contact" required className="field" placeholder="How do I reach you?" />
              </label>
            </div>
            <fieldset>
              <legend className="mb-2 text-sm text-mist">I&apos;m interested in</legend>
              <div className="flex flex-wrap gap-2">
                {interests.map((i) => {
                  const on = picked.includes(i);
                  return (
                    <button
                      type="button"
                      key={i}
                      aria-pressed={on}
                      onClick={() => setPicked((p) => (on ? p.filter((x) => x !== i) : [...p, i]))}
                      className="tab border-[var(--line)]"
                    >
                      {i}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <label className="block">
              <span className="mb-1.5 block text-sm text-mist">Message</span>
              <textarea name="message" required rows={5} className="field resize-y" placeholder="What are you building?" />
            </label>
            <button type="submit" className="btn btn-primary w-full">
              <Send size={16} /> Send via email
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
