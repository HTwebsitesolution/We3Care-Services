"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { phoneDisplay, whatsappHref } from "../lib/contact";

export function CornerDock() {
  const pathname = usePathname();
  const earlier = pathname.startsWith("/original");
  const [showTop, setShowTop] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (earlier) return;
    const sentinel = document.createElement("div");
    sentinel.setAttribute("aria-hidden", "true");
    sentinel.style.cssText =
      "position:absolute;top:32rem;width:1px;height:1px;pointer-events:none;";
    document.body.appendChild(sentinel);
    const watcher = new IntersectionObserver(([entry]) => {
      setShowTop(!entry.isIntersecting);
    });
    watcher.observe(sentinel);
    return () => {
      watcher.disconnect();
      sentinel.remove();
    };
  }, [earlier]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (earlier) return null;

  function toTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  function closeChat() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <div className="w3-dock">
      {showTop ? (
        <button type="button" className="w3-dock-top" aria-label="Back to top" onClick={toTop}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              fill="currentColor"
              d="M11 19.25a1.15 1.15 0 0 0 2 0v-8.2l3.35 3.35a1.15 1.15 0 0 0 1.63-1.63l-5.3-5.3a1.15 1.15 0 0 0-1.63 0l-5.3 5.3a1.15 1.15 0 1 0 1.63 1.63L11 11.05v8.2Z"
            />
          </svg>
        </button>
      ) : null}
      {open ? (
        <div
          id="w3-chat"
          ref={panelRef}
          className="w3-dock-panel"
          role="dialog"
          aria-label="Message We3Care on WhatsApp"
        >
          <p className="w3-dock-title">Message us on WhatsApp</p>
          <p>
            This opens a chat on {phoneDisplay}. A short greeting is already written.
            Nothing is sent until you send it in WhatsApp.
          </p>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            Continue on WhatsApp
          </a>
          <button type="button" className="w3-dock-close" onClick={closeChat}>
            Close
          </button>
        </div>
      ) : null}
      <button
        ref={toggleRef}
        type="button"
        className="w3-dock-chat"
        aria-label="WhatsApp"
        aria-expanded={open}
        aria-controls={open ? "w3-chat" : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M4.5 4.75h15a2 2 0 0 1 2 2v8.1a2 2 0 0 1-2 2H11l-4.6 3.15a.7.7 0 0 1-1.1-.58V16.85h-.8a2 2 0 0 1-2-2v-8.1a2 2 0 0 1 2-2Z"
          />
        </svg>
      </button>
    </div>
  );
}
