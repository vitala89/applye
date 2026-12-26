import { SCORE, sceneAt } from './scene-state';

describe('landing scene', () => {
  it('opens with the title and a small window that has not started', () => {
    expect(sceneAt(0)).toMatchObject({ titleOpacity: 1, grow: 0, step: 0, score: 0 });
  });

  it('clears the title before the window is full size', () => {
    const state = sceneAt(0.27);
    expect(state.titleOpacity).toBe(0);
    expect(state.grow).toBeLessThan(1);
  });

  it('plays the four steps in order', () => {
    expect([0.4, 0.55, 0.7, 0.9].map((p) => sceneAt(p).step)).toEqual([0, 1, 2, 3]);
  });

  it('finishes complete and stays there past the end', () => {
    expect(sceneAt(1)).toMatchObject({ step: 3, fills: [1, 1, 1, 1], score: SCORE });
    expect(sceneAt(1.5)).toEqual(sceneAt(1));
  });
});
