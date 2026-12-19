"use client";

import { UiIcon } from "./icons";
import { juliaPalette } from "@/lib/julia-palette";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

const LiquidChrome = dynamic(() => import("./vendor/liquid-chrome"), {
  ssr: false,
});

function subscribe(callback: () => void) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = window.matchMedia("(pointer: coarse)");
  reduced.addEventListener("change", callback);
  coarse.addEventListener("change", callback);
  return () => {
    reduced.removeEventListener("change", callback);
    coarse.removeEventListener("change", callback);
  };
}

function getMode() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;
  return window.matchMedia("(pointer: coarse)").matches ? 1 : 2;
}

export function ChromeStudy() {
  const mode = useSyncExternalStore(subscribe, getMode, () => 0);
  const [paused, setPaused] = useState(false);
  return (
    <figure className="chrome-figure">
      <div
        className="chrome-study"
        role="img"
        aria-label="Flowing Liquid Chrome reflecting the current colors of the Julia set background"
      >
        <Image
          className="chrome-still"
          src="/images/chrome-julia-still.webp"
          alt=""
          fill
          sizes="(max-width: 760px) 90vw, 50vw"
          priority
        />
        {mode > 0 && (
          <LiquidChrome
            color="#80bcff"
            tintSource={juliaPalette}
            speed={paused ? 0 : mode === 1 ? 0.025 : 0.08}
            amplitude={0.36}
            frequencyX={2.3}
            frequencyY={2.8}
            detail={mode === 1 ? 3 : 5}
            thickness={1.35}
            depth={0.85}
            roughness={0.16}
            exposure={1.5}
            interactive={!paused && mode === 2}
            rippleStrength={0.35}
            rippleSize={1.4}
            tilt={paused || mode === 1 ? 0 : 0.3}
            intro={false}
            maxDevicePixelRatio={mode === 1 ? 1 : 1.5}
          />
        )}
      </div>
      <figcaption>
        <span>Liquid Chrome / shared Julia palette</span>
        {mode > 0 && (
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-pressed={paused}
          >
            {paused ? "Play motion" : "Pause motion"}
            <UiIcon name={paused ? "play" : "pause"} size={15} />
          </button>
        )}
      </figcaption>
    </figure>
  );
}
