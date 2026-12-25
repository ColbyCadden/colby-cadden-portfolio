/** A number from 0 to 1 that the page moves, usually by scrolling, and a picture follows */
export interface Drive {
  follow: (listener: (progress: number) => void) => () => void;
}

export function createDrive(): Drive & { set: (progress: number) => void } {
  const listeners = new Set<(progress: number) => void>();
  let current = 0;
  return {
    set(progress) {
      if (progress === current) return;
      current = progress;
      listeners.forEach((listener) => listener(progress));
    },
    follow(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/** Which of `count` equal parts a progress value falls in */
export const partOf = (progress: number, count: number) =>
  Math.min(count - 1, Math.max(0, Math.floor(progress * count)));
