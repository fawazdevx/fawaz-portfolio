"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Nav from "./Nav";
import Loader from "./Loader";

const Terminal = dynamic(() => import("./Terminal"));

/** Opens the terminal from anywhere: window.dispatchEvent(new Event("open-terminal")). */
export function openTerminal() {
  window.dispatchEvent(new Event("open-terminal"));
}

export default function Chrome() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("open-terminal", show);
    return () => window.removeEventListener("open-terminal", show);
  }, []);

  return (
    <>
      <Loader />
      <Nav onTerminal={() => setOpen(true)} />
      {open && <Terminal onClose={() => setOpen(false)} />}
    </>
  );
}
