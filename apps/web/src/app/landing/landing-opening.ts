import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Track } from '../analytics/track.directive';
import { I18nService } from '../i18n/i18n.service';
import { COMING_SOON, RELEASES } from '../site';
import { SourceLink } from '../ui/source-link';
import { StrokeField } from '../ui/stroke-field';
import { WordReveal } from '../ui/word-reveal';

/** Sample posting. English in every locale: it is a picture of the app at work. */
const POSTING = 'Fullstack Engineer, Vantaform GmbH. German B2 required.';

/** The page opening: hero copy, a pasted-job example and the statement, over the stroke horizon. */
@Component({
  selector: 'app-landing-opening',
  imports: [RouterLink, SourceLink, StrokeField, Track, WordReveal],
  templateUrl: './landing-opening.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingOpening {
  readonly m = inject(I18nService).m;
  readonly releases = RELEASES;
  readonly comingSoon = COMING_SOON;

  /** Complete in the markup; typed out once in the browser. */
  readonly posting = signal(POSTING);
  readonly scored = signal(true);

  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
    afterNextRender(() => {
      const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? true;
      if (still) return;
      this.posting.set('');
      this.scored.set(false);
      this.timer = setTimeout(() => this.type(2), 700);
    });
  }

  private type(length: number): void {
    this.posting.set(POSTING.slice(0, length));
    this.timer =
      length < POSTING.length
        ? setTimeout(() => this.type(length + 2), 45)
        : setTimeout(() => this.scored.set(true), 260);
  }
}
