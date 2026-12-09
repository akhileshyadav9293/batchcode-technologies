"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Sparkles, X } from "lucide-react";

type PopupProps = {
  isOpen: boolean;
  onClose: () => void;
  eyebrow: string;
  title: string;
  description: ReactNode;
  children: ReactNode;
};

export default function Popup({
  isOpen,
  onClose,
  eyebrow,
  title,
  description,
  children,
}: PopupProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="site-dialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative overflow-hidden rounded-3xl border border-sky-300/20 bg-gradient-to-br from-brand-panel via-brand-surface to-brand-card-deep p-7 text-center shadow-2xl shadow-black/40 sm:p-10">
        <div className="absolute -right-20 -top-24 h-56 w-56 rounded-full bg-sky-400/10 blur-3xl" />
        <button
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-white/25 hover:text-white"
          type="button"
          aria-label="Close popup"
          autoFocus
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-300/20 bg-sky-300/10 text-sky-200 shadow-lg shadow-sky-950/30">
          <Sparkles size={28} />
        </div>
        <p className="relative mt-6 eyebrow">{eyebrow}</p>
        <h2
          className="relative mt-3 font-display text-2xl font-bold leading-tight text-white sm:text-3xl"
          id={titleId}
        >
          {title}
        </h2>
        <div
          className="relative mx-auto mt-4 max-w-md space-y-4 text-sm leading-7 text-slate-300"
          id={descriptionId}
        >
          {description}
        </div>
        <div className="relative mt-7">{children}</div>
      </div>
    </dialog>
  );
}
