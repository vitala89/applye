import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { I18nService } from '../i18n/i18n.service';
import { BrandMark } from '../shell/brand-mark';
import { MotionFrame, ScrollMotion, topOf } from '../ui/motion/scroll-motion';
import { WordReveal } from '../ui/word-reveal';
import { FINISHED, STEPS, SceneState, sceneAt } from './scene-state';

/**
 * An open app window that grows as the reader scrolls and plays one job through:
 * score, draft, review, and the stop before submitting.
 *
 * CSS decides whether the scene pins (motion allowed and scripts on). When it
 * does not, this shows the finished window in the normal page flow.
 */
@Component({
  selector: 'app-landing-scene',
  imports: [BrandMark, WordReveal],
  templateUrl: './landing-scene.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingScene {
  readonly m = inject(I18nService).m;
  readonly steps = STEPS;
  readonly menu = ['Dashboard', 'Discover', 'My Jobs', 'Pipeline', 'Interview Prep', 'Documents'];

  readonly step = signal(FINISHED.step);
  readonly score = signal(FINISHED.score);

  private readonly scene = viewChild.required<ElementRef<HTMLElement>>('scene');
  private readonly stage = viewChild.required<ElementRef<HTMLElement>>('stage');
  private readonly title = viewChild.required(WordReveal);

  constructor() {
    const motion = inject(ScrollMotion);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(motion.listen((frame) => this.play(frame))));
  }

  private play(frame: MotionFrame): void {
    const scene = this.scene().nativeElement;
    const pinned = getComputedStyle(this.stage().nativeElement).position === 'sticky';
    const travel = scene.offsetHeight - frame.vh;
    this.show(pinned ? sceneAt(-topOf(scene, frame) / travel) : FINISHED);
  }

  private show(state: SceneState): void {
    const { style } = this.scene().nativeElement;
    style.setProperty('--grow', String(state.grow));
    style.setProperty('--title', String(state.titleOpacity));
    state.fills.forEach((fill, i) => style.setProperty(`--fill-${i}`, String(fill)));
    this.title().light(state.title);
    this.step.set(state.step);
    this.score.set(state.score);
  }
}
