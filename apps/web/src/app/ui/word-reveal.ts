import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';
import { clamp, progress } from './motion/easing';
import { MotionFrame, ScrollMotion, topOf } from './motion/scroll-motion';

/** Unlit words stay faintly visible, so the sentence never looks missing. */
const DIM = 0.16;

/** Opacity of word `index` out of `count` when `amount` (0..1) of the sentence is lit. */
export function wordOpacity(amount: number, index: number, count: number): number {
  return DIM + ((1 - DIM) * clamp(amount * (count + 4) - index, 0, 4)) / 4;
}

/**
 * A sentence that lights up word by word as it scrolls through the viewport.
 * It is fully lit in the markup, so it reads without scripts and without motion.
 */
@Component({
  selector: 'app-word-reveal',
  template: `@for (word of words(); track $index) {
    <span>{{ word }}</span
    >&ngsp;
  }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WordReveal {
  readonly text = input.required<string>();
  /** A parent scene calls `light` itself instead of following this element's position. */
  readonly driven = input(false, { transform: booleanAttribute });

  readonly words = computed(() => this.text().split(/\s+/));

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    const motion = inject(ScrollMotion);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!this.driven()) destroyRef.onDestroy(motion.listen((frame) => this.follow(frame)));
    });
  }

  light(amount: number): void {
    const spans = this.host.children;
    for (let i = 0; i < spans.length; i++) {
      (spans[i] as HTMLElement).style.opacity = String(wordOpacity(amount, i, spans.length));
    }
  }

  private follow(frame: MotionFrame): void {
    const top = topOf(this.host, frame);
    this.light(frame.still ? 1 : progress(-top, -frame.vh * 0.8, -frame.vh * 0.28));
  }
}
