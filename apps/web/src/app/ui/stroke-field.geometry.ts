import { clamp, smooth } from './motion/easing';

/** One stroke, from its foot on the ground line to its tip. */
export interface Stroke {
  readonly x: number;
  readonly tipX: number;
  readonly tipY: number;
}

export interface FieldShape {
  readonly width: number;
  readonly height: number;
  /** 1 leans the strokes like the slash in the logo, 0 stands them up like its bar. */
  readonly lean: number;
  /** 0..1, how much of the horizon has grown in from the left. */
  readonly grow: number;
  /** Keeps the ground low on the left, where the opening copy stands. */
  readonly clearLeft?: boolean;
}

export const LAYERS = 3;

/** The slope of the logo's slash. */
const SLASH = 0.68;

function ridge(x: number): number {
  return (
    0.5 + 0.23 * Math.sin(x * 2.1 + 0.6) + 0.15 * Math.sin(x * 4.7 + 2) + 0.08 * Math.sin(x * 11.3)
  );
}

/** The strokes of one layer. Layer 0 is the farthest and tallest. */
export function strokes(shape: FieldShape, layer: number): Stroke[] {
  const { width, height, lean, grow } = shape;
  const gap = width < 700 ? 11 : 15;
  const out: Stroke[] = [];
  // Starts left of the edge so leaning strokes still cover the corner.
  for (let x = -height; x < width + 40; x += gap) {
    const along = (x / Math.max(width, 700)) * 2 + layer * 1.9;
    const grown = smooth(clamp(grow * 2.2 - (x / width) * 0.9 - layer * 0.15));
    const ground = shape.clearLeft ? 0.42 + 0.58 * smooth(clamp((x / width - 0.2) / 0.5)) : 1;
    const tall = height * (0.94 - layer * 0.2) * ridge(along) * ground * grown + 4;
    const foot = x + layer * 5;
    out.push({ x: foot, tipX: foot + SLASH * lean * tall, tipY: height - tall });
  }
  return out;
}

/** The logo's bar: the one stroke that never leans. */
export function bar(shape: FieldShape): { x: number; width: number; height: number } {
  return {
    x: Math.round(shape.width * 0.7),
    width: shape.width < 700 ? 6 : 9,
    height: shape.height * 0.86 * smooth(clamp(shape.grow * 1.6 - 0.6)),
  };
}
