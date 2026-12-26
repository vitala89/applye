import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnalyticsService } from './analytics/analytics.service';
import { SeoService } from './seo/seo.service';
import { SiteFooter } from './shell/site-footer';
import { SiteHeader } from './shell/site-header';
import { ConsentBanner } from './ui/consent-banner';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SiteHeader, SiteFooter, ConsentBanner],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  // Instantiated for their side effects: per-route meta tags, and analytics
  // that stay dormant until the visitor opts in.
  readonly seo = inject(SeoService);
  readonly analytics = inject(AnalyticsService);

  /** Moves focus itself: with `<base href>`, following `#main` would open the landing page. */
  skipToContent(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }
}
