import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { I18nService } from '../i18n/i18n.service';
import { progress } from '../ui/motion/easing';
import { MotionFrame, ScrollMotion, topOf } from '../ui/motion/scroll-motion';

/** Row in which Applye does nothing and the person submits. */
const SUBMIT_ROW = 2;

/** What Applye does against what the person does, divided by the bar from the logo. */
@Component({
  selector: 'app-landing-line',
  template: `
    <section class="line wrap">
      <h2>{{ m().line.title }}</h2>
      <div class="line__table" #table>
        <table>
          <thead>
            <tr>
              <th scope="col">Applye</th>
              <th scope="col">{{ m().line.you }}</th>
            </tr>
          </thead>
          <tbody>
            @for (row of m().line.rows; track row.you) {
              <tr [class.line__submit]="$index === submitRow">
                <td>{{ row.applye }}</td>
                <td>{{ row.you }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingLine {
  readonly m = inject(I18nService).m;
  readonly submitRow = SUBMIT_ROW;

  private readonly table = viewChild.required<ElementRef<HTMLElement>>('table');

  constructor() {
    const motion = inject(ScrollMotion);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(motion.listen((frame) => this.follow(frame))));
  }

  private follow(frame: MotionFrame): void {
    const table = this.table().nativeElement;
    const drawn = frame.still
      ? 1
      : progress(frame.vh * 0.72 - topOf(table, frame), 0, table.offsetHeight);
    table.style.setProperty('--drawn', String(drawn));
  }
}
