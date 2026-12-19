"use client";

import Image from "next/image";
import { UiIcon } from "./icons";
import { useState } from "react";

export function ProjectRecording() {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="recording">
      <div className="recording-image">
        <Image
          src={
            playing
              ? "/images/fractol-recording.gif"
              : "/images/fractol-still.webp"
          }
          alt="Julia set rendered by Ahmed's C and MiniLibX Fract-ol application"
          width={600}
          height={628}
          sizes="(max-width: 700px) 90vw, 600px"
          unoptimized={playing}
        />
      </div>
      <figcaption>
        <span>Original application recording</span>
        <button
          type="button"
          aria-pressed={playing}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? "Pause recording" : "Play recording"}{" "}
          <UiIcon name={playing ? "pause" : "play"} size={16} />
        </button>
      </figcaption>
    </figure>
  );
}
