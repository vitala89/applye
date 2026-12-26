import { FieldShape, LAYERS, bar, strokes } from './stroke-field.geometry';

const shape: FieldShape = { width: 1200, height: 300, lean: 1, grow: 1 };

describe('stroke field geometry', () => {
  it('leans like the slash and stands up like the bar', () => {
    expect(strokes(shape, 0).every((s) => s.tipX > s.x)).toBe(true);
    expect(strokes({ ...shape, lean: 0 }, 0).every((s) => s.tipX === s.x)).toBe(true);
  });

  it('stays inside the canvas and covers its whole width in every layer', () => {
    for (let layer = 0; layer < LAYERS; layer++) {
      const all = strokes(shape, layer);
      expect(all.every((s) => s.tipY >= 0 && s.tipY <= shape.height)).toBe(true);
      expect(all[0].x).toBeLessThan(0);
      expect(all[all.length - 1].x).toBeGreaterThanOrEqual(shape.width);
    }
  });

  it('keeps the left side low when copy stands there', () => {
    const tip = (clearLeft: boolean) =>
      strokes({ ...shape, clearLeft }, 0).find((s) => s.x > 100)?.tipY ?? 0;
    expect(tip(true)).toBeGreaterThan(tip(false));
  });

  it('is flat before it grows', () => {
    const flat = { ...shape, grow: 0 };
    expect(
      strokes(flat, 0)
        .filter((s) => s.x > 0)
        .every((s) => s.tipY === 296),
    ).toBe(true);
    expect(bar(flat).height).toBe(0);
  });
});
