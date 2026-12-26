import { ChangeDetectionStrategy, Component } from '@angular/core';

/** The logo symbol: a slash that takes the text colour and an upright indigo bar. */
@Component({
  selector: 'app-brand-mark',
  template: `
    <svg class="brand__mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <polygon points="37,10 45,10 15,54 7,54" fill="currentColor" />
      <rect x="50" y="10" width="8" height="44" fill="var(--accent)" />
    </svg>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrandMark {}
