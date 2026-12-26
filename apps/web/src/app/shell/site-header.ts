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
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Track } from '../analytics/track.directive';
import { I18nService } from '../i18n/i18n.service';
import { COMING_SOON, RELEASES } from '../site';
import { Icon } from '../ui/icon';
import { ScrollMotion } from '../ui/motion/scroll-motion';
import { SourceLink } from '../ui/source-link';
import { BrandMark } from './brand-mark';
import { ThemeService } from './theme.service';

/** Scroll distance after which the header folds into a floating bar. */
const FOLD_AT = 40;

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, BrandMark, Icon, SourceLink, Track],
  templateUrl: './site-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(keydown.escape)': 'closeMenu(true)' },
})
export class SiteHeader {
  private readonly i18n = inject(I18nService);
  private readonly themes = inject(ThemeService);
  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  readonly m = this.i18n.ui;
  readonly uiLocale = this.i18n.uiLocale;
  /** The logo returns to the reader's own landing page, not always `/`. */
  readonly homePath = this.i18n.homePath;
  readonly theme = this.themes.theme;
  readonly releases = RELEASES;
  readonly comingSoon = COMING_SOON;

  readonly folded = signal(false);
  readonly menuOpen = signal(false);

  constructor() {
    const motion = inject(ScrollMotion);
    const destroyRef = inject(DestroyRef);

    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (event instanceof NavigationEnd) this.menuOpen.set(false);
      });

    afterNextRender(() => {
      destroyRef.onDestroy(motion.listen(() => this.folded.set(window.scrollY > FOLD_AT)));
    });
  }

  toggleTheme(): void {
    this.themes.toggle();
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(returnFocus = false): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    if (returnFocus) this.menuButton()?.nativeElement.focus();
  }
}
