"use client";

import Image from "next/image";
import { UiIcon } from "./icons";
import { useEffect, useRef, useState } from "react";
import {
  DEFAULT_JULIA,
  JULIA_ITERATIONS,
  formatComplex,
  juliaHue,
  pointerToComplex,
  renderJuliaPixels,
  type Complex,
} from "@/lib/julia";
import { updateJuliaPalette } from "@/lib/julia-palette";

const VERTEX = `#version 300 es
const vec2 positions[3] = vec2[3](vec2(-1., -1.), vec2(3., -1.), vec2(-1., 3.));
void main() { gl_Position = vec4(positions[gl_VertexID], 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform vec2 uC;
uniform float uHue;
out vec4 fragColor;
void main() {
  vec2 z = (2. * gl_FragCoord.xy - uResolution) / min(uResolution.x, uResolution.y);
  z = (z - vec2(.6, 0.)) * 1.55;
  float escape = -1.;
  for (int i = 0; i < ${JULIA_ITERATIONS}; i++) {
    z = vec2(z.x * z.x - z.y * z.y, 2. * z.x * z.y) + uC;
    if (dot(z, z) > 256.) {
      escape = max(0., float(i) + 2. - log2(log2(length(z))));
      break;
    }
  }
  float strength = escape < 0. ? 0. : 1. - exp(-max(0., escape) * .13);
  vec3 phase = uHue + .18 * (1. - exp(-max(0., escape) * .03)) + vec3(0., .67, .33);
  vec3 color = .5 + .5 * cos(6.28318530718 * phase);
  fragColor = vec4(vec3(.025) + color * strength * .82, 1.);
}`;

const presets = [
  { name: "Branches", c: DEFAULT_JULIA },
  { name: "Spiral", c: { real: -0.8, imaginary: 0.156 } },
  { name: "Islands", c: { real: -0.123, imaginary: 0.745 } },
];

export function JuliaBackground() {
  const glCanvas = useRef<HTMLCanvasElement>(null);
  const cpuCanvas = useRef<HTMLCanvasElement>(null);
  const readout = useRef<HTMLOutputElement>(null);
  const realInput = useRef<HTMLInputElement>(null);
  const imaginaryInput = useRef<HTMLInputElement>(null);
  const parameter = useRef<Complex>({ ...DEFAULT_JULIA });
  const frozenRef = useRef(false);
  const requestRender = useRef<() => void>(() => {});
  const [frozen, setFrozen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [generation, setGeneration] = useState(0);

  useEffect(() => {
    const canvas = glCanvas.current;
    const fallback = cpuCanvas.current;
    if (!canvas || !fallback) return;
    let frame = 0;
    let previousFrame = 0;
    let disposed = false;
    let lost = false;
    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: "low-power",
    });
    const cpu = fallback.getContext("2d", { alpha: false });
    let program: WebGLProgram | null = null;
    let vao: WebGLVertexArrayObject | null = null;
    let resolution: WebGLUniformLocation | null = null;
    let constant: WebGLUniformLocation | null = null;
    let hue: WebGLUniformLocation | null = null;
    const shaders: WebGLShader[] = [];

    if (gl) {
      const vertex = gl.createShader(gl.VERTEX_SHADER);
      const fragment = gl.createShader(gl.FRAGMENT_SHADER);
      if (vertex && fragment) {
        shaders.push(vertex, fragment);
        gl.shaderSource(vertex, VERTEX);
        gl.shaderSource(fragment, FRAGMENT);
        gl.compileShader(vertex);
        gl.compileShader(fragment);
        if (
          gl.getShaderParameter(vertex, gl.COMPILE_STATUS) &&
          gl.getShaderParameter(fragment, gl.COMPILE_STATUS)
        ) {
          program = gl.createProgram();
          if (program) {
            gl.attachShader(program, vertex);
            gl.attachShader(program, fragment);
            gl.linkProgram(program);
            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
              gl.deleteProgram(program);
              program = null;
            }
          }
        }
      }
      if (program) {
        vao = gl.createVertexArray();
        resolution = gl.getUniformLocation(program, "uResolution");
        constant = gl.getUniformLocation(program, "uC");
        hue = gl.getUniformLocation(program, "uHue");
      }
    }

    function render(now: number) {
      frame = 0;
      if (disposed || document.hidden) return;
      if (now - previousFrame < 40) {
        frame = requestAnimationFrame(render);
        return;
      }
      previousFrame = now;
      const c = parameter.current;
      const aspect = innerWidth / innerHeight;
      const width = Math.min(innerWidth, program && !lost ? 1050 : 420);
      const height = Math.max(1, Math.round(width / aspect));
      if (gl && program && !lost) {
        if (canvas!.width !== width || canvas!.height !== height) {
          canvas!.width = width;
          canvas!.height = height;
        }
        gl.viewport(0, 0, width, height);
        gl.useProgram(program);
        gl.bindVertexArray(vao);
        gl.uniform2f(resolution, width, height);
        gl.uniform2f(constant, c.real, c.imaginary);
        gl.uniform1f(hue, juliaHue(c) / 360);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        canvas!.dataset.ready = "true";
        delete fallback!.dataset.ready;
      } else if (cpu) {
        fallback!.width = width;
        fallback!.height = height;
        const pixels = renderJuliaPixels(width, height, c);
        cpu.putImageData(
          new ImageData(new Uint8ClampedArray(pixels), width, height),
          0,
          0,
        );
        fallback!.dataset.ready = "true";
      }
      if (readout.current) readout.current.value = formatComplex(c);
      if (realInput.current) realInput.current.value = String(c.real);
      if (imaginaryInput.current)
        imaginaryInput.current.value = String(c.imaginary);
      document.documentElement.style.setProperty(
        "--julia-hue",
        String(juliaHue(c)),
      );
      updateJuliaPalette(c);
    }
    function schedule() {
      if (!disposed && !frame && !document.hidden)
        frame = requestAnimationFrame(render);
    }
    requestRender.current = schedule;
    function onPointer(event: PointerEvent) {
      if (
        frozenRef.current ||
        event.pointerType === "touch" ||
        (event.target instanceof Element &&
          event.target.closest(".julia-controls"))
      )
        return;
      parameter.current = pointerToComplex(
        event.clientX / innerWidth,
        event.clientY / innerHeight,
      );
      schedule();
    }
    function onVisibility() {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else schedule();
    }
    function onLost(event: Event) {
      event.preventDefault();
      lost = true;
      delete canvas!.dataset.ready;
      schedule();
    }
    function onRestored() {
      setGeneration((value) => value + 1);
    }
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", onVisibility);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    schedule();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      requestRender.current = () => {};
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      delete canvas.dataset.ready;
      delete fallback.dataset.ready;
      if (gl) {
        if (vao) gl.deleteVertexArray(vao);
        if (program) gl.deleteProgram(program);
        shaders.forEach((shader) => gl.deleteShader(shader));
      }
    };
  }, [generation]);

  useEffect(() => {
    if (expanded) requestRender.current();
  }, [expanded]);

  function toggleFrozen() {
    frozenRef.current = !frozenRef.current;
    setFrozen(frozenRef.current);
  }
  function chooseParameter(c: Complex) {
    parameter.current = { ...c };
    requestRender.current();
  }

  return (
    <>
      <div className="julia-background" aria-hidden="true">
        <Image
          src="/images/julia-background.webp"
          alt=""
          fill
          sizes="100vw"
          priority
          className="julia-still"
        />
        <canvas ref={glCanvas} className="julia-canvas" />
        <canvas ref={cpuCanvas} className="julia-canvas julia-cpu" />
      </div>
      <aside
        className="julia-controls"
        aria-label="Interactive Julia set background controls"
        onKeyDown={(event) => {
          if (event.key === "Escape") setExpanded(false);
        }}
      >
        {expanded && (
          <div id="julia-settings" className="julia-settings">
            <div className="julia-settings-heading">
              <h2>A little Fract-ol, everywhere.</h2>
              <p>
                Move your mouse to change c in z² + c. The Chrome shares the
                same palette.
              </p>
            </div>
            <label htmlFor="julia-real">
              Real part <span>Re(c)</span>
            </label>
            <input
              ref={realInput}
              id="julia-real"
              type="range"
              min="-1.5"
              max="0.5"
              step="0.001"
              defaultValue={DEFAULT_JULIA.real}
              onChange={(event) =>
                chooseParameter({
                  ...parameter.current,
                  real: Number(event.target.value),
                })
              }
            />
            <label htmlFor="julia-imaginary">
              Imaginary part <span>Im(c)</span>
            </label>
            <input
              ref={imaginaryInput}
              id="julia-imaginary"
              type="range"
              min="-1"
              max="1"
              step="0.001"
              defaultValue={DEFAULT_JULIA.imaginary}
              onChange={(event) =>
                chooseParameter({
                  ...parameter.current,
                  imaginary: Number(event.target.value),
                })
              }
            />
            <div className="julia-presets">
              {presets.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => chooseParameter(preset.c)}
                >
                  {preset.name}
                </button>
              ))}
            </div>
            <p className="julia-settings-note">
              Horizontal → real · Vertical → imaginary
              <br />
              No automatic animation. You’re in control.
            </p>
          </div>
        )}
        <div className="julia-toolbar">
          <button
            className="julia-toggle"
            type="button"
            aria-expanded={expanded}
            aria-controls={expanded ? "julia-settings" : undefined}
            onClick={() => setExpanded(!expanded)}
            aria-label={
              expanded ? "Close fractal settings" : "Open fractal settings"
            }
          >
            <UiIcon name="settings" size={17} />
            <span>z² + c</span>
            <UiIcon name={expanded ? "minus" : "plus"} size={13} />
          </button>
          <output
            ref={readout}
            aria-live="off"
            aria-label="Current complex parameter c"
          >
            {formatComplex(DEFAULT_JULIA)}
          </output>
          <button
            type="button"
            className="julia-freeze"
            onClick={toggleFrozen}
            aria-pressed={frozen}
          >
            {frozen ? "Unfreeze" : "Freeze"}
            <UiIcon name={frozen ? "play" : "pause"} size={13} />
          </button>
        </div>
      </aside>
    </>
  );
}
