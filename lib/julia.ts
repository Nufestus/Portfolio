export type Complex = { real: number; imaginary: number };

export const DEFAULT_JULIA: Complex = { real: -0.74543, imaginary: 0.11301 };
export const JULIA_ITERATIONS = 180;

export function pointerToComplex(x: number, y: number): Complex {
  return {
    real: -1.5 + Math.max(0, Math.min(1, x)) * 2,
    imaginary: 1 - Math.max(0, Math.min(1, y)) * 2,
  };
}

export function juliaHue(c: Complex): number {
  return 205 + (c.real + 0.74543) * 45 + (c.imaginary - 0.11301) * 35;
}

export function juliaTint(c: Complex): number[] {
  const phase = juliaHue(c) / 360 + 0.125;
  return [0, 0.67, 0.33].map((offset) =>
    Math.pow(
      0.2 + 0.78 * (0.5 + 0.5 * Math.cos(2 * Math.PI * (phase + offset))),
      2.2,
    ),
  );
}

export function formatComplex(c: Complex): string {
  return `${c.real.toFixed(3)} ${c.imaginary < 0 ? "−" : "+"} ${Math.abs(c.imaginary).toFixed(3)}i`;
}

/** Smooth escape-time count for z(n+1) = z(n)^2 + c. */
export function juliaEscape(
  real: number,
  imaginary: number,
  c: Complex,
  iterations = JULIA_ITERATIONS,
): number {
  for (let i = 0; i < iterations; i++) {
    const nextReal = real * real - imaginary * imaginary + c.real;
    imaginary = 2 * real * imaginary + c.imaginary;
    real = nextReal;
    const squared = real * real + imaginary * imaginary;
    if (squared > 256) return Math.max(0, i + 2 - Math.log2(Math.log2(Math.sqrt(squared))));
  }
  return -1;
}

/** CPU renderer also supplies the no-JavaScript preview and WebGL fallback. */
export function renderJuliaPixels(
  width: number,
  height: number,
  c: Complex,
): Uint8ClampedArray {
  const pixels = new Uint8ClampedArray(width * height * 4);
  const unit = Math.min(width, height);
  const hue = juliaHue(c) / 360;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const real = ((2 * x - width) / unit - 0.6) * 1.55;
      const imaginary = ((height - 2 * y) / unit) * 1.55;
      const escape = juliaEscape(real, imaginary, c);
      const offset = (y * width + x) * 4;
      const strength =
        escape < 0 ? 0 : 1 - Math.exp(-Math.max(0, escape) * 0.13);
      for (let channel = 0; channel < 3; channel++) {
        const phase =
          hue +
          0.18 * (1 - Math.exp(-Math.max(0, escape) * 0.03)) +
          [0.0, 0.67, 0.33][channel];
        const color = 0.5 + 0.5 * Math.cos(2 * Math.PI * phase);
        pixels[offset + channel] = Math.round(
          (0.025 + color * strength * 0.82) * 255,
        );
      }
      pixels[offset + 3] = 255;
    }
  }
  return pixels;
}
