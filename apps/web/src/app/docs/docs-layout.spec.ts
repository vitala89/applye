import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { DocsLayout } from './docs-layout';

@Component({ template: '' })
class Page {}

describe('DocsLayout', () => {
  beforeEach(() => {
    globalThis.IntersectionObserver = class {
      observe = jest.fn();
      disconnect = jest.fn();
    } as unknown as typeof IntersectionObserver;
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'docs', component: DocsLayout, children: [{ path: '**', component: Page }] },
        ]),
      ],
    });
  });

  it('folds the page list again after a page is chosen', async () => {
    const harness = await RouterTestingHarness.create('/docs/flow');
    const menu = harness.routeNativeElement?.querySelector<HTMLButtonElement>('.dx__menu');
    menu?.click();
    await harness.fixture.whenStable();
    expect(menu?.getAttribute('aria-expanded')).toBe('true');

    await harness.navigateByUrl('/docs/install');
    await harness.fixture.whenStable();
    expect(menu?.getAttribute('aria-expanded')).toBe('false');
  });
});
