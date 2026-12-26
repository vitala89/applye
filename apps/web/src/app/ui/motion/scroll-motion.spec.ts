import { TestBed } from '@angular/core/testing';
import { MotionFrame, ScrollMotion } from './scroll-motion';

describe('ScrollMotion', () => {
  let frames: FrameRequestCallback[];
  let now: number;
  let stop: () => void;

  const run = (count: number) => {
    for (let i = 0; i < count; i++) frames.shift()?.((now += 16));
  };
  const scrollTo = (y: number) => {
    Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
    window.dispatchEvent(new Event('scroll'));
  };

  beforeEach(() => {
    frames = [];
    now = 0;
    jest.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => frames.push(cb));
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  });
  afterEach(() => {
    stop();
    jest.restoreAllMocks();
    Reflect.deleteProperty(window, 'matchMedia');
  });

  it('glides to the scroll position, then stops asking for frames', () => {
    const seen: number[] = [];
    stop = TestBed.inject(ScrollMotion).listen((f) => void seen.push(f.y));
    run(1);
    expect(frames).toHaveLength(0);

    scrollTo(300);
    run(1);
    expect(seen.at(-1)).toBeGreaterThan(0);
    expect(seen.at(-1)).toBeLessThan(300);

    run(200);
    expect(seen.at(-1)).toBe(300);
    expect(frames).toHaveLength(0);
  });

  it('skips the glide when reduced motion is asked for', () => {
    Object.defineProperty(window, 'matchMedia', {
      value: () => ({ matches: true }),
      configurable: true,
    });
    let frame: MotionFrame | undefined;
    stop = TestBed.inject(ScrollMotion).listen((f) => void (frame = f));
    run(1);
    scrollTo(300);
    run(1);
    expect(frame).toMatchObject({ y: 300, push: 0, still: true });
    expect(frames).toHaveLength(0);
  });

  it('stops listening to scroll once the last listener leaves', () => {
    const listener = jest.fn();
    stop = TestBed.inject(ScrollMotion).listen(listener);
    run(1);
    stop();
    scrollTo(300);
    expect(frames).toHaveLength(0);
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
