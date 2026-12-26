import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { I18nService } from '../i18n/i18n.service';
import { localePath } from '../i18n/locales';
import { progress, smooth } from '../ui/motion/easing';
import { MotionFrame, ScrollMotion, topOf } from '../ui/motion/scroll-motion';

/** The four features: large panels, with a pinned index that marks the current one. */
@Component({
  selector: 'app-landing-work',
  templateUrl: './landing-work.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingWork {
  private readonly i18n = inject(I18nService);

  readonly m = this.i18n.m;
  /** `<base href>` sends a bare `#anchor` to the English page, so links carry the full path. */
  readonly page = computed(() => localePath(this.i18n.locale()));
  readonly current = signal(0);

  private readonly rail = viewChild.required<ElementRef<HTMLElement>>('rail');
  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');

  constructor() {
    const motion = inject(ScrollMotion);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(motion.listen((frame) => this.follow(frame))));
  }

  /** Scrolls to a panel without changing the address, which would reload the route's position. */
  jump(event: Event, index: number): void {
    event.preventDefault();
    const card = this.list().nativeElement.children[index] as HTMLElement;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    card.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
    card.focus({ preventScroll: true });
  }

  private follow(frame: MotionFrame): void {
    const list = this.list().nativeElement;
    const { vh, still } = frame;
    const read = progress(vh * 0.5 - topOf(list, frame), 0, list.offsetHeight);
    this.rail().nativeElement.style.setProperty('--read', String(read));

    let current = 0;
    Array.from(list.children).forEach((card, i) => {
      const top = topOf(card, frame);
      if (top < vh * 0.55) current = i;
      const enter = still ? 1 : smooth(progress(vh - top, 0, vh * 0.55));
      (card as HTMLElement).style.setProperty('--enter', String(enter));
    });
    this.current.set(current);
  }
}
