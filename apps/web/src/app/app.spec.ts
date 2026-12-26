import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App (shell)', () => {
  beforeEach(async () => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  async function render(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the brand wordmark', async () => {
    expect((await render()).querySelector('.brand')?.textContent).toContain('applye');
  });

  it('switches the theme from the header', async () => {
    const button = (await render()).querySelector<HTMLButtonElement>('.icon-btn');
    button?.click();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('opens the small-screen menu and closes it with Escape, returning focus', async () => {
    const fixture = TestBed.createComponent(App);
    document.body.append(fixture.nativeElement);
    await fixture.whenStable();
    const button = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      '.nav__menu',
    );
    button?.click();
    await fixture.whenStable();
    expect(button?.getAttribute('aria-expanded')).toBe('true');

    const link = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('.nav__links a');
    link?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(button?.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);
    fixture.nativeElement.remove();
  });

  it('skips to the content without leaving the page', async () => {
    const root = await render();
    document.body.append(root);
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    root.querySelector('.skip-link')?.dispatchEvent(click);
    expect(click.defaultPrevented).toBe(true);
    expect(document.activeElement?.id).toBe('main');
    root.remove();
  });

  it('links every language from the footer', async () => {
    const links = (await render()).querySelectorAll('.langs a');
    expect([...links].map((a) => a.getAttribute('hreflang')).sort()).toEqual([
      'de',
      'en',
      'es',
      'pl',
      'ru',
      'uk',
    ]);
  });
});
