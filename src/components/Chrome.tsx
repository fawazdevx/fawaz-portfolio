"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Nav from "./Nav";
import Loader from "./Loader";
import Dock from "./Dock";
import Tour from "./Tour";

const Terminal = dynamic(() => import("./Terminal"));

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
      <Tour />
      <Dock />
      {open && <Terminal onClose={() => setOpen(false)} />}
    </>
  );
}
