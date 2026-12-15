import { profile } from "@/data/portfolio";

export const navLinks = [
  ["Studio", "#studio"],
  ["Work", "#work"],
  ["About", "#about"],
  ["Tools", "#tools"],
  ["Folders", "#folders"],
  ["Contact", "#contact"],
] as const;

export const callHref = `mailto:${profile.email}?subject=${encodeURIComponent("Let's book a call")}`;
