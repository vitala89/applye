import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'applye-theme';

/** Browser chrome colour per theme. Mirrored by the bootstrap script in index.html. */
const CHROME: Record<Theme, string> = { light: '#dfe1ec', dark: '#1b1b22' };

/** The reader's light or dark choice. Light until they choose. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  private readonly current = signal<Theme>(this.initial());

  readonly theme = this.current.asReadonly();

  toggle(): void {
    const theme: Theme = this.current() === 'dark' ? 'light' : 'dark';
    this.current.set(theme);
    this.doc.documentElement.setAttribute('data-theme', theme);
    this.doc.querySelector('meta[name="theme-color"]')?.setAttribute('content', CHROME[theme]);
    try {
      this.doc.defaultView?.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Private mode / storage disabled; theme still applies for this session.
    }
  }

  /** index.html has already applied the stored theme before first paint. */
  private initial(): Theme {
    return this.doc.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }
}
