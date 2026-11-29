import type { ReactNode } from "react";
import { whatsappHref } from "../lib/contact";

export function WhatsAppLink({ children = "Message on WhatsApp" }: { children?: ReactNode }) {
  return (
    <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
