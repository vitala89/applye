import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Track } from '../analytics/track.directive';
import { I18nService } from '../i18n/i18n.service';
import { AUTHOR, CONTACT_EMAIL, DISCORD, LINKEDIN, X_TWITTER, YEAR } from '../site';
import { LanguageSwitcher } from '../ui/language-switcher';
import { SourceLink } from '../ui/source-link';
import { StrokeField } from '../ui/stroke-field';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, LanguageSwitcher, SourceLink, StrokeField, Track],
  templateUrl: './site-footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {
  private readonly i18n = inject(I18nService);

  readonly m = this.i18n.ui;
  readonly uiLocale = this.i18n.uiLocale;
  readonly author = AUTHOR;
  readonly contactEmail = CONTACT_EMAIL;
  readonly year = YEAR;
  /** Channels appear once their URL is filled in `site.ts`. */
  readonly channels = [
    { label: 'Discord', url: DISCORD },
    { label: 'LinkedIn', url: LINKEDIN },
    { label: 'X', url: X_TWITTER },
  ].filter((channel) => channel.url !== '');
}
