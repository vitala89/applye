import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  booleanAttribute,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { ThemeService } from '../shell/theme.service';
import { progress, smooth } from './motion/easing';
import { MotionFrame, ScrollMotion, topOf } from './motion/scroll-motion';
import { FieldShape, LAYERS, bar, strokes } from './stroke-field.geometry';

/** How long the horizon takes to grow in, in milliseconds. */
const GROW_MS = 1700;

/**
 * The site's scenery: a horizon of strokes at the angle of the logo's slash,
 * which stand upright as the reader scrolls through it. Drawn on one canvas
 * instead of loaded as a picture, and redrawn only while it is on screen.
 * Purely decorative, so it is hidden from assistive technology.
 */
@Component({
  selector: 'app-stroke-field',
  template: `<canvas #canvas aria-hidden="true"></canvas>`,
  styles: `
    :host,
    canvas {
      display: block;
      width: 100%;
      height: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StrokeField {
  /** The page opening: low ground under the copy, and scrolling the whole section straightens it. */
  readonly opening = input(false, { transform: booleanAttribute });
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly motion = inject(ScrollMotion);
  private readonly theme = inject(ThemeService).theme;
  private visible = false;
  private grow = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);

    effect(() => {
      this.theme();
      this.motion.wake();
    });

    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const observer = new IntersectionObserver(([entry]) => {
        this.visible = entry.isIntersecting;
        this.motion.wake();
      });
      observer.observe(this.canvas().nativeElement);
      const stop = this.motion.listen((frame) => this.draw(frame));
      destroyRef.onDestroy(() => {
        observer.disconnect();
        stop();
      });
    });
  }

  private draw(frame: MotionFrame): boolean {
    if (!this.visible) return false;
    const canvas = this.canvas().nativeElement;
    const pen = canvas.getContext('2d');
    if (!pen) return false;

    this.grow = frame.still ? 1 : Math.min(1, this.grow + frame.dt / GROW_MS);
    const box = canvas.getBoundingClientRect();
    this.paint(pen, {
      width: box.width,
      height: box.height,
      lean: frame.still ? 1 : 1 - smooth(this.passed(canvas, box, frame)) + frame.push,
      grow: this.grow,
      clearLeft: this.opening(),
    });
    return this.grow < 1;
  }

  /** 0..1, how far the reader has scrolled through this scenery. */
  private passed(canvas: HTMLElement, box: DOMRect, frame: MotionFrame): number {
    const section = this.opening() ? canvas.closest('section') : null;
    return section
      ? progress(-topOf(section, frame), 0, section.offsetHeight - frame.vh)
      : progress(frame.vh - box.top - frame.lag, 0, box.height);
  }

  private paint(pen: CanvasRenderingContext2D, shape: FieldShape): void {
    const { canvas } = pen;
    const scale = Math.min(devicePixelRatio || 1, 2);
    const width = Math.round(shape.width * scale);
    const height = Math.round(shape.height * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const css = getComputedStyle(canvas);
    pen.setTransform(scale, 0, 0, scale, 0, 0);
    pen.clearRect(0, 0, shape.width, shape.height);

    for (let layer = 0; layer < LAYERS; layer++) {
      pen.beginPath();
      for (const s of strokes(shape, layer)) {
        pen.moveTo(s.x, shape.height);
        pen.lineTo(s.tipX, s.tipY);
      }
      pen.lineWidth = 2.5 + layer * 1.1;
      pen.strokeStyle = css.getPropertyValue(`--field-${layer + 1}`);
      pen.stroke();
    }
    const upright = bar(shape);
    pen.fillStyle = css.getPropertyValue('--accent');
    pen.fillRect(upright.x, shape.height - upright.height, upright.width, upright.height);
  }
}
