"use client";

import { ArrowUpRight, SquareTerminal } from "lucide-react";
import { openTerminal } from "@/lib/events";

export default function PlayCard() {
  return (
    <button
      onClick={openTerminal}
      className="panel panel-hover group flex w-full max-w-xs items-center gap-4 p-3 pr-4 text-left"
    >
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet/20 text-lilac">
        <SquareTerminal size={20} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">Play: open the terminal</span>
        <span className="block text-xs text-mist">Explore my work with commands</span>
      </span>
      <ArrowUpRight size={18} className="text-mist transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lilac" />
    </button>
  );
}
