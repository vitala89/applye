import { approach, clamp, progress, smooth } from './easing';

describe('easing', () => {
  it('holds a value inside its range', () => {
    expect([clamp(-1), clamp(0.4), clamp(2)]).toEqual([0, 0.4, 1]);
  });

  it('measures progress and survives an empty range', () => {
    expect(progress(150, 100, 200)).toBe(0.5);
    expect(progress(99, 100, 100)).toBe(0);
    expect(progress(100, 100, 100)).toBe(1);
  });

  it('keeps the ends and the middle when smoothing', () => {
    expect([smooth(0), smooth(0.5), smooth(1)]).toEqual([0, 0.5, 1]);
  });

  it('lands in the same place whatever the frame rate', () => {
    const once = approach(0, 100, 32, 95);
    const twice = approach(approach(0, 100, 16, 95), 100, 16, 95);
    expect(twice).toBeCloseTo(once, 8);
  });
});
