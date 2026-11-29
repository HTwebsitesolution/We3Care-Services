"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { WhatsAppLink } from "./WhatsAppLink";
import { email, emailHref, phoneDisplay, phoneHref } from "../lib/contact";

const currentLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/how-care-begins", label: "How care begins" },
  { href: "/contact", label: "Contact" },
];

const earlierLinks = [
  { href: "/original#services", label: "Services" },
  { href: "/original#begins", label: "How care begins" },
  { href: "/original#contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const earlier = pathname.startsWith("/original");
  const links = earlier ? earlierLinks : currentLinks;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!earlier) {
    return (
      <>
        <p className="w3-preview" role="note">
          CQC registration is in progress. Email <a href={emailHref}>{email}</a>,
          call <a href={phoneHref}>{phoneDisplay}</a>, or <WhatsAppLink>message us on WhatsApp</WhatsAppLink>.
          This form does not send an enquiry.
        </p>
        <header className="w3-header">
          <div className="shell w3-header-bar">
            <a className="w3-logo" href="/" aria-label="We3Care home">
              <img src="/logo-lockup-ivory.png" alt="" width={1593} height={957} />
            </a>
            <button
              className="w3-menu"
              type="button"
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Close" : "Menu"}
            </button>
            <nav
              id="site-nav"
              className="w3-nav"
              aria-label="Primary"
              data-open={open ? "true" : undefined}
            >
              {links.map((link) => {
                const current =
                  link.href === "/services"
                    ? pathname === "/services" || pathname.startsWith("/services/")
                    : pathname === link.href;
                return (
                  <a key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={current ? "page" : undefined}>
                    {link.label}
                  </a>
                );
              })}
              <a className="w3-button" href="/contact" onClick={() => setOpen(false)}>
                Discuss your care needs
              </a>
            </nav>
          </div>
        </header>
      </>
    );
  }

  return (
    <header className="site-header">
      <div className="shell header-bar">
        <a className="logo-link" href="/original" aria-label="We3Care home">
          <img src="/logo-lockup.png" alt="We3Care" width={1593} height={957} />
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
