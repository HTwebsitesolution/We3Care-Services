"use client";

import { useEffect, useRef } from "react";

export function RespiteMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function apply() {
      if (!video) return;
      if (motion.matches) {
        video.pause();
        return;
      }
      void video.play().catch(() => undefined);
    }

    apply();
    motion.addEventListener("change", apply);
    return () => motion.removeEventListener("change", apply);
  }, []);

  return (
    <div className="w3-respite-media" aria-hidden="true">
      <video ref={videoRef} autoPlay muted loop playsInline preload="auto">
        <source src="/we3care.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
