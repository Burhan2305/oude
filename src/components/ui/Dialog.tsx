"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";

/** Native modal dialog: focus trapped, Escape closes, focus returns to the opener. */
export function Dialog({ label, onClose, children, className }: { label: string; onClose: () => void; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const opener = document.activeElement as HTMLElement | null;
    if (!el.open) el.showModal();
    document.body.classList.add("locked");
    return () => {
      el.close();
      document.body.classList.remove("locked");
      opener?.focus?.();
    };
  }, []);
  return (
    <dialog ref={ref} aria-label={label} className={className} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="relative max-h-[calc(100dvh-1.5rem)] overflow-y-auto bg-ivory text-ink">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-2 right-2 z-10 grid size-11 place-items-center bg-ivory/90"><X className="size-5" aria-hidden="true" /></button>
        {children}
      </div>
    </dialog>
  );
}
