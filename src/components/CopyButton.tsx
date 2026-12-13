"use client";

import { useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa";

export default function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      aria-label={`Copy ${label}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-xs font-bold text-brand transition hover:bg-brand hover:text-white"
    >
      {done ? <FaCheck aria-hidden /> : <FaRegCopy aria-hidden />}
      {done ? "Copied" : "Copy"}
    </button>
  );
}
