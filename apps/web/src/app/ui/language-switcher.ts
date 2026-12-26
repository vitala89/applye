import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnalyticsService } from '../analytics/analytics.service';
import { I18nService } from '../i18n/i18n.service';
import { LocaleCode, localePath } from '../i18n/locales';
import { Icon } from './icon';

/**
 * Switches between the localised landing pages.
 *
 * It looks like a select but is a list of real links inside `<details>`, so each
 * language is crawlable and shareable, and it works without scripts. Every
 * language stays listed, and the one being read is named on the button.
 */
@Component({
  selector: 'app-language-switcher',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  host: {
    '(document:click)': 'closeOutside($event)',
    '(keydown.escape)': 'close(true)',
    '(focusout)': 'closeWhenLeft($event)',
  },
  template: `
    <details class="langs" #panel>
      <summary class="langs__current">
        <span class="visually-hidden">{{ i18n.ui().nav.language }}: </span>
        {{ current().label }}
        <app-icon class="langs__caret" name="chevron-down" [size]="16" [strokeWidth]="2" />
      </summary>
      <ul class="langs__list">
        @for (l of i18n.locales; track l.code) {
          <li>
            <a
              [routerLink]="path(l.code)"
              [class.is-active]="i18n.uiLocale() === l.code"
              [attr.lang]="l.code"
              [attr.hreflang]="l.code"
              [attr.aria-current]="i18n.uiLocale() === l.code ? 'true' : null"
              (click)="switched(l.code); close()"
              >{{ l.label }}</a
            >
          </li>
        }
      </ul>
    </details>
  `,
})
export class LanguageSwitcher {
  readonly i18n = inject(I18nService);
  readonly path = localePath;
  /** The language being read, shown on the closed switcher. */
  readonly current = computed(
    () => this.i18n.locales.find((l) => l.code === this.i18n.uiLocale()) ?? this.i18n.locales[0],
  );

  private readonly panel = viewChild.required<ElementRef<HTMLDetailsElement>>('panel');

  private readonly analytics = inject(AnalyticsService);

  /**
   * Records the switch. Clicking the language you are already reading is not a
   * switch, and counting it would inflate the one number this event exists to
   * answer: which translations people actually reach for.
   */
  switched(to: LocaleCode): void {
    const from = this.i18n.uiLocale();
    if (from === to) return;
    this.analytics.localeSwitch(from, to);
  }

  close(returnFocus = false): void {
    const panel = this.panel().nativeElement;
    if (!panel.open) return;
    panel.open = false;
    if (returnFocus) panel.querySelector('summary')?.focus();
  }

  closeOutside(event: Event): void {
    if (!this.panel().nativeElement.contains(event.target as Node)) this.close();
  }

  /** Closes when Tab moves on. A click on plain text has no next target and is left alone. */
  closeWhenLeft(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (next && !this.panel().nativeElement.contains(next)) this.close();
  }
}
