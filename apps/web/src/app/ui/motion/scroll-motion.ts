import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { approach, clamp } from './easing';

export interface MotionFrame {
  /** Eased scroll position. Trails the real one, so scenes glide between wheel steps. */
  readonly y: number;
  /** How far the eased position trails the real one, in pixels. */
  readonly lag: number;
  /** Viewport height. */
  readonly vh: number;
  /** Signed scroll speed, -0.35..0.35, settling back to 0. */
  readonly push: number;
  /** Milliseconds since the previous frame. */
  readonly dt: number;
  /** The visitor asked for reduced motion: draw the finished state. */
  readonly still: boolean;
}

/** Where an element's top edge sits in the viewport, measured at the eased position. */
export function topOf(element: Element, frame: MotionFrame): number {
  return element.getBoundingClientRect().top + frame.lag;
}

/** Draws one frame. Returns `true` to ask for another while its own animation runs. */
export type MotionListener = (frame: MotionFrame) => boolean | void;

/**
 * One animation loop for the whole site.
 *
 * The page scrolls natively; nothing here moves it. The loop runs only while
 * the eased position is still catching up or a listener is mid-animation, and
 * sleeps otherwise.
 */
@Injectable({ providedIn: 'root' })
export class ScrollMotion {
  private readonly win = inject(DOCUMENT).defaultView;
  private readonly listeners = new Set<MotionListener>();
  private y = 0;
  private push = 0;
  private last = 0;
  private running = false;

  /** Registers a listener and returns the function that removes it. Browser only. */
  listen(listener: MotionListener): () => void {
    if (this.listeners.size === 0) {
      this.y = this.win?.scrollY ?? 0;
      this.win?.addEventListener('scroll', this.wake, { passive: true });
      this.win?.addEventListener('resize', this.wake, { passive: true });
    }
    this.listeners.add(listener);
    this.wake();
    return () => {
      this.listeners.delete(listener);
      if (this.listeners.size > 0) return;
      this.win?.removeEventListener('scroll', this.wake);
      this.win?.removeEventListener('resize', this.wake);
    };
  }

  /** Asks for a frame, for changes the scroll position does not show. */
  readonly wake = (): void => {
    if (this.running || !this.win?.requestAnimationFrame) return;
    this.running = true;
    this.last = 0;
    this.win.requestAnimationFrame(this.tick);
  };

  private readonly tick = (now: number): void => {
    const win = this.win;
    if (!win) return;
    const dt = this.last ? Math.min(50, now - this.last) : 16;
    this.last = now;

    const still = win.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const target = win.scrollY;
    const gap = target - this.y;
    // A jump (navigation, End key) is not something to replay: go straight there.
    this.y =
      still || Math.abs(gap) > win.innerHeight * 3 ? target : approach(this.y, target, dt, 95);
    if (Math.abs(target - this.y) < 0.3) this.y = target;
    this.push = still ? 0 : approach(this.push, clamp(gap / 900, -0.35, 0.35), dt, 160);

    const frame: MotionFrame = {
      y: this.y,
      lag: target - this.y,
      vh: win.innerHeight,
      push: this.push,
      dt,
      still,
    };
    let more = this.y !== target || Math.abs(this.push) > 0.002;
    for (const listener of this.listeners) more = listener(frame) === true || more;

    this.running = more && this.listeners.size > 0;
    if (this.running) win.requestAnimationFrame(this.tick);
  };
}
