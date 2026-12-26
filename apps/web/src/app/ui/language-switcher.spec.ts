import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LanguageSwitcher } from './language-switcher';

describe('LanguageSwitcher', () => {
  let root: HTMLElement;
  let panel: HTMLDetailsElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(LanguageSwitcher);
    root = fixture.nativeElement;
    document.body.append(root);
    await fixture.whenStable();
    panel = root.querySelector('details') as HTMLDetailsElement;
  });

  afterEach(() => root.remove());

  it('shows the language being read and lists all six', () => {
    expect(panel.open).toBe(false);
    expect(root.querySelector('summary')?.textContent).toContain('English');
    expect(root.querySelectorAll('.langs__list a')).toHaveLength(6);
  });

  it('closes with Escape and returns focus', () => {
    panel.open = true;
    const link = root.querySelector('.langs__list a');
    link?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(panel.open).toBe(false);
    expect(document.activeElement).toBe(root.querySelector('summary'));
  });

  it('closes when the reader clicks elsewhere', () => {
    panel.open = true;
    document.body.click();
    expect(panel.open).toBe(false);
  });
});
