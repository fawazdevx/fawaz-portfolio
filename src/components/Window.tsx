"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

/** Desktop-style modal window with a title bar. Mount it to open it. */
export default function Window({
  title,
  onClose,
  wide,
  children,
}: {
  title: string;
  onClose: () => void;
  wide?: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={`window${wide ? " wide" : ""}`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] bg-panel-2/70 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-3 w-3 rounded-full bg-[#ff6b8b]/80" />
            <span className="h-3 w-3 rounded-full bg-[#fbbf24]/80" />
            <span className="h-3 w-3 rounded-full bg-[#4ade80]/80" />
          </span>
          <span className="font-mono text-xs text-mist">{title}</span>
        </div>
        <button
          onClick={onClose}
          aria-label={`Close ${title}`}
          className="grid h-8 w-8 place-items-center rounded-full text-mist hover:bg-white/5 hover:text-fg"
        >
          <X size={16} />
        </button>
      </div>
      <div className="overflow-y-auto p-5 sm:p-7">{children}</div>
    </dialog>
  );
}
