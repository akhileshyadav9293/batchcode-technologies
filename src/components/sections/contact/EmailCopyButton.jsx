"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export default function EmailCopyButton({ address }) {
  const [copyStatus, setCopyStatus] = useState("idle");

  async function copyEmail() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable.");
      }

      await navigator.clipboard.writeText(address);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <>
      <button
        type="button"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/10 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 cursor-pointer"
        onClick={copyEmail}
        aria-label={`Copy ${address}`}
        title={copyStatus === "copied" ? "Copied" : "Copy email address"}
      >
        {copyStatus === "copied" ? (
          <Check size={16} aria-hidden="true" />
        ) : (
          <Copy size={16} aria-hidden="true" />
        )}
      </button>
    </>
  );
}
