"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const LOADING_SCREEN_DURATION_MS = 5800;

export default function TypewriterLoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timeoutId = window.setTimeout(
      () => setIsVisible(false),
      LOADING_SCREEN_DURATION_MS,
    );

    return () => window.clearTimeout(timeoutId);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="typewriter-loader-overlay" aria-hidden="true">
      <Image
        className="typewriter-loader-art"
        src="/typewriter-loader.svg"
        width={800}
        height={450}
        alt=""
        unoptimized
        preload
      />
    </div>
  );
}
