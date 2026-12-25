"use client";

import { useEffect, useRef, useState } from "react";

const DESKTOP_SOURCE = "/videos/hero-desktop.mp4";
const MOBILE_SOURCE = "/videos/hero-mobile.mp4";
const MOBILE_QUERY = "(max-width: 767px) and (orientation: portrait)";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    let inView = true;

    function sync() {
      if (!video) return;
      if (motion.matches || connection?.saveData || !inView || userPausedRef.current) {
        video.pause();
        return;
      }
      if (!video.getAttribute("src")) {
        video.src = window.matchMedia(MOBILE_QUERY).matches ? MOBILE_SOURCE : DESKTOP_SOURCE;
      }
      // Autoplay can be refused (iOS Low Power Mode); the poster simply stays.
      video.play().catch(() => {});
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    motion.addEventListener("change", sync);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      video.pause();
    };
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    userPausedRef.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => {
          setReady(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[var(--cc-dur-slow)] ease-[var(--ease-cc)] motion-reduce:hidden ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />
      {ready ? (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute right-4 bottom-6 z-20 inline-flex size-11 items-center justify-center rounded-cc-sm border border-hairline-strong bg-core-black/60 text-titanium transition-colors hover:border-titanium hover:text-core-white motion-reduce:hidden sm:right-6 lg:right-8 lg:bottom-8"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4">
            {playing ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" /> : <path d="M8 5v14l11-7z" />}
          </svg>
        </button>
      ) : null}
    </>
  );
}
