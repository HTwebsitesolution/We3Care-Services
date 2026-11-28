"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const revisedLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#begins", label: "How care begins" },
  { href: "/#contact", label: "Contact" },
];

const earlierLinks = [
  { href: "/original#services", label: "Services" },
  { href: "/original#begins", label: "How care begins" },
  { href: "/original#contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const earlier = pathname.startsWith("/original");
  const links = earlier ? earlierLinks : revisedLinks;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!earlier) {
    return (
      <header className="d2-header">
        <div className="shell d2-header-bar">
          <a className="d2-logo" href="/" aria-label="We3Care home">
            <img src="/logo-lockup-white.png" alt="" width={1593} height={957} />
          </a>
          <button
            className="d2-menu"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" className="d2-nav" aria-label="Primary" data-open={open ? "true" : undefined}>
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <a className="button d2-nav-button" href="/#contact" onClick={() => setOpen(false)}>
              Discuss your care needs
            </a>
          </nav>
        </div>
      </header>
    );
  }

  return (
    <header className="site-header">
      <div className="shell header-bar">
        <a className="logo-link" href="/original" aria-label="We3Care home">
          <img
            src="/logo-lockup.png"
            alt="We3Care"
            width={1593}
            height={957}
          />
        </a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className="nav" aria-label="Primary" data-open={open ? "true" : undefined}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="button" href="/original#contact" onClick={() => setOpen(false)}>
            Discuss your care needs
          </a>
        </nav>
      </div>
    </header>
  );
}
