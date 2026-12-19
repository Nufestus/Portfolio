import { DEFAULT_JULIA, juliaTint, type Complex } from "./julia";

let tint = juliaTint(DEFAULT_JULIA);
const listeners = new Set<() => void>();

export function updateJuliaPalette(c: Complex) {
  tint = juliaTint(c);
  listeners.forEach((listener) => listener());
}

// The shader reads this shared palette directly, without React pointer renders.
export const juliaPalette = {
  read: () => tint,
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
