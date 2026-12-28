export const clamp = (t: number) => Math.min(1, Math.max(0, t));
export const mix = (from: number, to: number, t: number) => from + (to - from) * t;
export const between = (time: number, from: number, to: number) => clamp((time - from) / (to - from));
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const easeIn = (t: number) => t ** 2;
export const easeOut = (t: number) => 1 - (1 - t) ** 2;
export const arc = (t: number) => 4 * t * (1 - t);
export const overshoot = (t: number) => (t <= 0 ? 0 : 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2);
