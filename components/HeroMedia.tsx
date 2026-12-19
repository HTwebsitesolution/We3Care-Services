"use client";

import { useEffect, useRef } from "react";

const heroSrc = "/images/brand/We3Care%20homepage%20-hero.mp4";
const heroRate = 0.75;

export function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function slow() {
      if (!video) return;
      video.defaultPlaybackRate = heroRate;
      video.playbackRate = heroRate;
    }

    function apply() {
      if (!video) return;
      slow();
      if (motion.matches) {
        video.pause();
        return;
      }
      void video.play().catch(() => undefined);
    }

    apply();
    video.addEventListener("loadedmetadata", slow);
    motion.addEventListener("change", apply);
    return () => {
      video.removeEventListener("loadedmetadata", slow);
      motion.removeEventListener("change", apply);
    };
  }, []);

  return (
    <figure className="w3-hero-figure">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="An older woman and a younger woman sit on a sofa, smiling, each holding a cup of tea."
      >
        <source src={heroSrc} type="video/mp4" />
      </video>
    </figure>
  );
}
